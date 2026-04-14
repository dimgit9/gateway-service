import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from '@/modules/auth/auth.module';
import { PassportModule } from '@dimgit9/passport';
import { getPassportConfig } from './config';
import { AccountModule } from '@/modules/account/account.module';
import { UsersModule } from '@/modules/users/users.module';
import { ObservabilityModule } from '@/observability/observability.module';
import { MediaModule } from '@/modules/media/media.module';
import { MovieModule } from '@/modules/movie/movie.module';
import { CategoryModule } from '@/modules/category/category.module';
import { TheatreModule } from '@/modules/theatre/theatre.module';
import { HallModule } from '@/modules/hall/hall.module';
import { SeatModule } from '@/modules/seat/seat.module';
import { SeanceModule } from '@/modules/seance/seance.module';
import { PaymentModule } from '@/modules/payment/payment.module';
import { WebhookModule } from '@/modules/webhook/webhook.module';
import { RefundModule } from '@/modules/refund/refund.module';
import { BookingModule } from '@/modules/booking/booking.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: [
        `.env.${process.env.NODE_ENV}.local`,
        `.env.${process.env.NODE_ENV}`,
        '.env',
      ],
      isGlobal: true,
    }),
    PassportModule.registerAsync({
      useFactory: getPassportConfig,
      inject: [ConfigService],
    }),
    ObservabilityModule,
    AuthModule,
    AccountModule,
    UsersModule,
    MediaModule,
    MovieModule,
    CategoryModule,
    TheatreModule,
    HallModule,
    SeatModule,
    SeanceModule,
    PaymentModule,
    RefundModule,
    WebhookModule,
    BookingModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
