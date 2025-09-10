
'use client';
import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  image: string;
}

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  items: OrderItem[];
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  trackingNumber?: string;
  estimatedDelivery?: string;
}

const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'FF-2024-001',
    date: '2024-01-15',
    status: 'delivered',
    total: 24.97,
    trackingNumber: 'FF123456789',
    items: [
      {
        id: '1',
        name: 'Organic Strawberries',
        quantity: 2,
        price: 4.99,
        image: 'https://readdy.ai/api/search-image?query=Fresh%20organic%20strawberries%20in%20container%2C%20bright%20red%20color%2C%20green%20leaves%2C%20clean%20background%2C%20professional%20food%20photography&width=300&height=200&seq=order-strawberry&orientation=landscape'
      },
      {
        id: '2',
        name: 'Fresh Blueberries',
        quantity: 1,
        price: 6.99,
        image: 'https://readdy.ai/api/search-image?query=Fresh%20organic%20blueberries%20in%20container%2C%20deep%20blue%20color%2C%20plump%20berries%2C%20clean%20background%2C%20professional%20food%20photography&width=300&height=200&seq=order-blueberry&orientation=landscape'
      },
      {
        id: '3',
        name: 'Navel Oranges',
        quantity: 2,
        price: 3.99,
        image: 'https://readdy.ai/api/search-image?query=Fresh%20navel%20oranges%20in%20bag%2C%20bright%20orange%20color%2C%20clean%20background%2C%20professional%20food%20photography&width=300&height=200&seq=order-orange&orientation=landscape'
      }
    ],
    shippingAddress: {
      street: '123 Main Street',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90210'
    }
  },
  {
    id: '2',
    orderNumber: 'FF-2024-002',
    date: '2024-01-18',
    status: 'shipped',
    total: 18.97,
    trackingNumber: 'FF987654321',
    estimatedDelivery: 'January 20, 2024',
    items: [
      {
        id: '4',
        name: 'Red Apples',
        quantity: 1,
        price: 4.99,
        image: 'https://readdy.ai/api/search-image?query=Fresh%20red%20apples%20in%20bag%2C%20bright%20red%20color%2C%20glossy%20skin%2C%20clean%20background%2C%20professional%20food%20photography&width=300&height=200&seq=order-apple&orientation=landscape'
      },
      {
        id: '5',
        name: 'Bananas',
        quantity: 2,
        price: 2.99,
        image: 'https://readdy.ai/api/search-image?query=Fresh%20yellow%20bananas%20bunch%2C%20bright%20yellow%20color%2C%20clean%20background%2C%20professional%20food%20photography&width=300&height=200&seq=order-banana&orientation=landscape'
      },
      {
        id: '6',
        name: 'Mangoes',
        quantity: 1,
        price: 7.99,
        image: 'https://readdy.ai/api/search-image?query=Fresh%20tropical%20mangoes%2C%20orange-red%20color%2C%20clean%20background%2C%20professional%20food%20photography&width=300&height=200&seq=order-mango&orientation=landscape'
      }
    ],
    shippingAddress: {
      street: '456 Oak Avenue',
      city: 'Beverly Hills',
      state: 'CA',
      zipCode: '90212'
    }
  },
  {
    id: '3',
    orderNumber: 'FF-2024-003',
    date: '2024-01-20',
    status: 'processing',
    total: 15.98,
    estimatedDelivery: 'January 22, 2024',
    items: [
      {
        id: '7',
        name: 'Grapes',
        quantity: 1,
        price: 5.99,
        image: 'https://readdy.ai/api/search-image?query=Fresh%20green%20grapes%20cluster%2C%20bright%20green%20color%2C%20plump%20grapes%2C%20clean%20background%2C%20professional%20food%20photography&width=300&height=200&seq=order-grape&orientation=landscape'
      },
      {
        id: '8',
        name: 'Pineapple',
        quantity: 1,
        price: 4.99,
        image: 'https://readdy.ai/api/search-image?query=Fresh%20whole%20pineapple%2C%20golden%20yellow%20color%2C%20spiky%20texture%2C%20clean%20background%2C%20professional%20food%20photography&width=300&height=200&seq=order-pineapple&orientation=landscape'
      },
      {
        id: '9',
        name: 'Lemons',
        quantity: 1,
        price: 4.99,
        image: 'https://readdy.ai/api/search-image?query=Fresh%20yellow%20lemons%20in%20bag%2C%20bright%20yellow%20color%2C%20textured%20skin%2C%20clean%20background%2C%20professional%20food%20photography&width=300&height=200&seq=order-lemon&orientation=landscape'
      }
    ],
    shippingAddress: {
      street: '789 Pine Street',
      city: 'Santa Monica',
      state: 'CA',
      zipCode: '90401'
    }
  }
];

export default function OrdersPage() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showOrderDetail, setShowOrderDetail] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-gray-100 text-gray-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'ri-check-double-line';
      case 'shipped':
        return 'ri-truck-line';
      case 'processing':
        return 'ri-time-line';
      case 'pending':
        return 'ri-clock-line';
      case 'cancelled':
        return 'ri-close-circle-line';
      default:
        return 'ri-information-line';
    }
  };

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setShowOrderDetail(true);
  };

  const handleCloseDetail = () => {
    setShowOrderDetail(false);
    setSelectedOrder(null);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-4">Your Orders</h1>
            <p className="text-xl text-green-100 max-w-2xl mx-auto">
              Track your fresh fruit deliveries and view your order history
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">
          {/* Orders Summary */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="bg-green-50 p-6 rounded-xl text-center">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-check-double-line text-white w-6 h-6 flex items-center justify-center"></i>
              </div>
              <div className="text-2xl font-bold text-green-600 mb-2">1</div>
              <div className="text-gray-600">Delivered</div>
            </div>

            <div className="bg-blue-50 p-6 rounded-xl text-center">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-truck-line text-white w-6 h-6 flex items-center justify-center"></i>
              </div>
              <div className="text-2xl font-bold text-blue-600 mb-2">1</div>
              <div className="text-gray-600">Shipped</div>
            </div>

            <div className="bg-yellow-50 p-6 rounded-xl text-center">
              <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-time-line text-white w-6 h-6 flex items-center justify-center"></i>
              </div>
              <div className="text-2xl font-bold text-yellow-600 mb-2">1</div>
              <div className="text-gray-600">Processing</div>
            </div>

            <div className="bg-purple-50 p-6 rounded-xl text-center">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-shopping-bag-line text-white w-6 h-6 flex items-center justify-center"></i>
              </div>
              <div className="text-2xl font-bold text-purple-600 mb-2">3</div>
              <div className="text-gray-600">Total Orders</div>
            </div>
          </div>

          {/* Orders List */}
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Order History</h2>
            
            <div className="space-y-6">
              {mockOrders.map((order) => (
                <div key={order.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">Order {order.orderNumber}</h3>
                          <p className="text-gray-600">Placed on {new Date(order.date).toLocaleDateString()}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                          <i className={`${getStatusIcon(order.status)} w-4 h-4 flex items-center justify-center inline mr-2`}></i>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-xl font-bold text-gray-900">${order.total.toFixed(2)}</div>
                        <div className="text-sm text-gray-600">{order.items.length} items</div>
                      </div>
                    </div>

                    {/* Order Items Preview */}
                    <div className="flex items-center space-x-4 mb-4">
                      {order.items.slice(0, 3).map((item) => (
                        <div key={item.id} className="flex items-center space-x-2">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-12 rounded-lg object-cover object-top"
                          />
                          <div className="text-sm">
                            <div className="font-medium text-gray-900">{item.name}</div>
                            <div className="text-gray-600">Qty: {item.quantity}</div>
                          </div>
                        </div>
                      ))}
                      {order.items.length > 3 && (
                        <div className="text-sm text-gray-600">
                          +{order.items.length - 3} more items
                        </div>
                      )}
                    </div>

                    {/* Order Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="text-sm text-gray-600">
                        {order.status === 'shipped' && order.estimatedDelivery && (
                          <span>Estimated delivery: {order.estimatedDelivery}</span>
                        )}
                        {order.status === 'processing' && order.estimatedDelivery && (
                          <span>Estimated delivery: {order.estimatedDelivery}</span>
                        )}
                        {order.trackingNumber && (
                          <span>Tracking: {order.trackingNumber}</span>
                        )}
                      </div>
                      
                      <div className="flex space-x-3">
                        <button
                          onClick={() => handleViewOrder(order)}
                          className="px-4 py-2 text-green-600 border border-green-600 rounded-lg hover:bg-green-50 text-sm font-medium whitespace-nowrap cursor-pointer"
                        >
                          View Details
                        </button>
                        {order.status === 'delivered' && (
                          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-medium whitespace-nowrap cursor-pointer">
                            Reorder
                          </button>
                        )}
                        {(order.status === 'shipped' || order.status === 'processing') && (
                          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium whitespace-nowrap cursor-pointer">
                            Track Order
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {mockOrders.length === 0 && (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="ri-shopping-bag-line text-gray-400 w-12 h-12 flex items-center justify-center"></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No orders yet</h3>
                <p className="text-gray-600 mb-6">Start shopping for fresh fruits to see your orders here</p>
                <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg whitespace-nowrap cursor-pointer">
                  Shop Now
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Order Detail Modal */}
        {showOrderDetail && selectedOrder && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Order Details</h2>
                  <button
                    onClick={handleCloseDetail}
                    className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer"
                  >
                    <i className="ri-close-line w-6 h-6 flex items-center justify-center text-gray-500"></i>
                  </button>
                </div>
              </div>

              <div className="p-6">
                {/* Order Info */}
                <div className="mb-8">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Order Information</h3>
                      <div className="space-y-2 text-sm">
                        <div><span className="font-medium">Order Number:</span> {selectedOrder.orderNumber}</div>
                        <div><span className="font-medium">Date:</span> {new Date(selectedOrder.date).toLocaleDateString()}</div>
                        <div><span className="font-medium">Status:</span> 
                          <span className={`ml-2 px-2 py-1 rounded text-xs ${getStatusColor(selectedOrder.status)}`}>
                            {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                          </span>
                        </div>
                        {selectedOrder.trackingNumber && (
                          <div><span className="font-medium">Tracking:</span> {selectedOrder.trackingNumber}</div>
                        )}
                        {selectedOrder.estimatedDelivery && (
                          <div><span className="font-medium">Est. Delivery:</span> {selectedOrder.estimatedDelivery}</div>
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-4">Shipping Address</h3>
                      <div className="text-sm text-gray-600">
                        <div>{selectedOrder.shippingAddress.street}</div>
                        <div>{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zipCode}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4">Items Ordered</h3>
                  <div className="space-y-4">
                    {selectedOrder.items.map((item) => (
                      <div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-lg object-cover object-top"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{item.name}</h4>
                          <div className="text-sm text-gray-600">Quantity: {item.quantity}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</div>
                          <div className="text-sm text-gray-600">${item.price} each</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Summary */}
                <div className="border-t pt-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-semibold">Total Amount</span>
                    <span className="text-2xl font-bold text-green-600">${selectedOrder.total.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex space-x-4">
                    {selectedOrder.status === 'delivered' && (
                      <button className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg whitespace-nowrap cursor-pointer">
                        Reorder Items
                      </button>
                    )}
                    {(selectedOrder.status === 'shipped' || selectedOrder.status === 'processing') && (
                      <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg whitespace-nowrap cursor-pointer">
                        Track Package
                      </button>
                    )}
                    <button
                      onClick={handleCloseDetail}
                      className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 whitespace-nowrap cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
