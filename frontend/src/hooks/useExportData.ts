import { useState, useCallback, useRef } from 'react';

export interface ColumnMapping<T> {
  header: string;
  key: keyof T | string;
  format?: (val: unknown) => string;
}

interface UseExportDataProps<T> {
  fetchPageFn: (query: Record<string, unknown>) => Promise<{ data: T[]; meta: { total: number; last_page: number; limit: number } }>;
  columns: ColumnMapping<T>[];
  fileName?: string;
  chunkSize?: number;
}

export function useExportData<T>({
  fetchPageFn,
  columns,
  fileName = 'export.csv',
  chunkSize = 100,
}: UseExportDataProps<T>) {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);
  const [processedRecords, setProcessedRecords] = useState(0);

  const activeQueryRef = useRef<Record<string, unknown>>({});

  const startExport = useCallback((currentQuery: Record<string, unknown>) => {
    // Exclude pagination parameters from query, as we will handle it in chunking
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { page, limit, ...rest } = currentQuery || {};
    activeQueryRef.current = rest;
    
    setIsConfirmOpen(true);
    setIsExporting(false);
    setProgress(0);
    setTotalRecords(0);
    setProcessedRecords(0);
  }, []);

  const cancelExport = useCallback(() => {
    if (isExporting) return; // Prevent canceling while actively downloading
    setIsConfirmOpen(false);
  }, [isExporting]);

  const convertToCSV = (data: T[]): string => {
    const csvHeaders = columns.map(col => `"${col.header.replace(/"/g, '""')}"`).join(',');
    
    const csvRows = data.map(row => {
      return columns.map(col => {
        // Resolve nested key paths if any, e.g., 'user.name'
        let val: unknown = row;
        if (typeof col.key === 'string' && col.key.includes('.')) {
          const parts = col.key.split('.');
          for (const part of parts) {
            if (val && typeof val === 'object') {
              val = (val as Record<string, unknown>)[part];
            } else {
              val = undefined;
            }
          }
        } else {
          val = row[col.key as keyof T];
        }

        // Apply formatting
        let formattedVal = col.format ? col.format(val) : (val === null || val === undefined ? '' : String(val));
        
        // Escape quotes
        formattedVal = formattedVal.replace(/"/g, '""');
        
        return `"${formattedVal}"`;
      }).join(',');
    });

    // Return with UTF-8 BOM to support Excel opening automatically with correct characters
    return '\ufeff' + [csvHeaders, ...csvRows].join('\n');
  };

  const confirmExport = async () => {
    setIsExporting(true);
    setProgress(0);
    
    try {
      // Step 1: Fetch the first page to get total count
      const firstPageResponse = await fetchPageFn({
        ...activeQueryRef.current,
        page: 1,
        limit: chunkSize,
      });

      const total = firstPageResponse.meta.total;
      setTotalRecords(total);

      if (total === 0) {
        setIsExporting(false);
        setIsConfirmOpen(false);
        alert("No records to export.");
        return;
      }

      let allData: T[] = [...firstPageResponse.data];
      let currentProcessed = allData.length;
      setProcessedRecords(currentProcessed);
      setProgress(Math.round((currentProcessed / total) * 100));

      const totalPages = Math.ceil(total / chunkSize);

      // Step 2: Fetch subsequent pages sequentially to prevent timeouts & show progress
      for (let page = 2; page <= totalPages; page++) {
        // Safe spacing interval to prevent hitting API rate limit too hard
        await new Promise(resolve => setTimeout(resolve, 100));

        const pageResponse = await fetchPageFn({
          ...activeQueryRef.current,
          page,
          limit: chunkSize,
        });

        allData = allData.concat(pageResponse.data);
        currentProcessed = allData.length;
        setProcessedRecords(currentProcessed);
        setProgress(Math.round((currentProcessed / total) * 100));
      }

      // Step 3: Convert to CSV and trigger browser download
      const csvContent = convertToCSV(allData);
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', fileName);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      // Finish cleanly
      setIsConfirmOpen(false);
      setIsExporting(false);
    } catch (error) {
      console.error("Failed to export data:", error);
      setIsExporting(false);
      alert("An error occurred during export. Please try again.");
    }
  };

  return {
    isConfirmOpen,
    isExporting,
    progress,
    totalRecords,
    processedRecords,
    startExport,
    confirmExport,
    cancelExport,
  };
}
