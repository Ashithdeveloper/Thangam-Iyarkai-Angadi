import { notFound } from 'next/navigation';
import { ProductsManager } from '@/features/admin/ProductsManager';
import { CategoriesManager } from '@/features/admin/CategoriesManager';
import { InventoryManager } from '@/features/admin/InventoryManager';
import { OrdersManager } from '@/features/admin/OrdersManager';
import { CustomersManager } from '@/features/admin/CustomersManager';
import { ShippingCodManager } from '@/features/admin/ShippingCodManager';
import {
  BannersManager,
  CouponsManager,
} from '@/features/admin/CouponsBannersManager';
import { SettingsManager } from '@/features/admin/SettingsManager';

export default function AdminSectionPage({
  params,
}: {
  params: { section: string };
}) {
  switch (params.section) {
    case 'products':
      return <ProductsManager />;
    case 'categories':
      return <CategoriesManager />;
    case 'inventory':
      return <InventoryManager />;
    case 'orders':
      return <OrdersManager />;
    case 'customers':
      return <CustomersManager />;
    case 'shipping':
      return <ShippingCodManager mode="shipping" />;
    case 'cod':
      return <ShippingCodManager mode="cod" />;
    case 'coupons':
      return <CouponsManager />;
    case 'banners':
      return <BannersManager />;
    case 'settings':
      return <SettingsManager />;
    default:
      notFound();
  }
}
