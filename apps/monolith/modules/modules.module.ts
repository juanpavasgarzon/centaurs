import { SharedModule } from '@cerberus/shared/shared.module';
import { Module } from '@nestjs/common';
import { BillingModule } from './billing/billing.module';
import { IdentityModule } from './identity/identity.module';
import { OrdersModule } from './orders/orders.module';

@Module({
  imports: [SharedModule.forRoot(), IdentityModule, OrdersModule, BillingModule],
})
export class ModulesModule {}
