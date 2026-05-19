import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MailModule } from './mail/mail.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './users/user.module';
import { RoleModule } from './roles/role.module';
import { GenParamsModule } from './gen-params/gen-params.module';
import { EntryModule } from './entries/entry.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), MailModule, AuthModule, UserModule, RoleModule, GenParamsModule, EntryModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
