import products from './products.json';

export const adminDashboardData = {
  overview: [
    { label: 'Revenue', value: '$148.6K', change: '+12.4%', tone: '#0ea5e9' },
    { label: 'Orders', value: '2,481', change: '+8.1%', tone: '#8b5cf6' },
    { label: 'Users', value: '18.2K', change: '+5.6%', tone: '#10b981' },
    { label: 'Products', value: String(products.length).padStart(2, '0'), change: '+4 new', tone: '#f97316' },
  ],
  salesChannels: [
    { label: 'Organic search', value: 44 },
    { label: 'Email campaigns', value: 22 },
    { label: 'Influencer traffic', value: 18 },
    { label: 'Paid ads', value: 16 },
  ],
  recentOrders: [
    { id: 'EK-9001', customer: 'Noah Clark', total: '$424.00', status: 'Packed' },
    { id: 'EK-9002', customer: 'Emma Reed', total: '$819.99', status: 'Pending' },
    { id: 'EK-9003', customer: 'Isabella White', total: '$112.50', status: 'Shipped' },
  ],
  users: [
    { name: 'Ava Martinez', role: 'Admin', status: 'Active' },
    { name: 'Liam Carter', role: 'Vendor', status: 'Active' },
    { name: 'Sophia Brown', role: 'Customer', status: 'VIP' },
  ],
  coupons: [
    { code: 'WELCOME10', usage: 148, status: 'Live' },
    { code: 'SPRING20', usage: 92, status: 'Scheduled' },
    { code: 'FREESHIP', usage: 311, status: 'Live' },
  ],
};

export const vendorDashboardData = {
  overview: [
    { label: 'Gross Sales', value: '$42.8K', change: '+16.2%', tone: '#0ea5e9' },
    { label: 'Orders', value: '624', change: '+10.2%', tone: '#8b5cf6' },
    { label: 'Earnings', value: '$12.9K', change: '+7.3%', tone: '#10b981' },
    { label: 'Low Stock', value: '07', change: 'Needs action', tone: '#f97316' },
  ],
  inventory: products.slice(0, 5).map((product, index) => ({
    id: product.id,
    name: product.name,
    stock: Math.max(product.stock - index * 2, 2),
    price: `$${product.price.toFixed(2)}`,
    status: product.stock > 10 ? 'Healthy' : 'Low',
  })),
  orders: [
    { id: 'VD-301', customer: 'Olivia Scott', amount: '$259.99', status: 'Delivered' },
    { id: 'VD-302', customer: 'Ethan Gray', amount: '$129.99', status: 'Processing' },
    { id: 'VD-303', customer: 'Lucas Hall', amount: '$189.99', status: 'Ready to ship' },
  ],
  earnings: [
    { label: 'Store conversion', value: '5.2%' },
    { label: 'Repeat buyers', value: '31%' },
    { label: 'Refund rate', value: '1.8%' },
  ],
};

export const customerDashboardData = {
  overview: [
    { label: 'Orders', value: '18', change: '3 in transit', tone: '#0ea5e9' },
    { label: 'Wishlist', value: '12', change: '4 sale alerts', tone: '#8b5cf6' },
    { label: 'Saved Addresses', value: '03', change: 'Home + Office', tone: '#10b981' },
    { label: 'Reward Points', value: '2,140', change: 'Gold tier', tone: '#f97316' },
  ],
  orders: [
    { id: 'CU-1001', item: 'Urban Leather Jacket', status: 'Delivered', eta: 'Apr 18' },
    { id: 'CU-1002', item: 'Zen Wireless Headphones', status: 'Shipped', eta: 'Apr 24' },
    { id: 'CU-1003', item: 'Minimal Backpack Pro', status: 'Processing', eta: 'Apr 27' },
  ],
  addresses: [
    { label: 'Home', line: '221 Market Street, San Francisco, CA', primary: true },
    { label: 'Office', line: '80 Howard Street, San Francisco, CA', primary: false },
  ],
  recentlyViewed: products.slice(0, 4),
};
