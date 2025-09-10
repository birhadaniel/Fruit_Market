
'use client';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        {/* Hero Section */}
        <div 
          className="relative bg-cover bg-center h-[500px] flex items-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://readdy.ai/api/search-image?query=Fresh%20organic%20fruit%20farm%20with%20green%20fields%2C%20farmers%20harvesting%20fruits%2C%20natural%20sunlight%2C%20sustainable%20agriculture%2C%20healthy%20lifestyle%2C%20vibrant%20colors%2C%20professional%20photography%2C%20high%20quality%2C%20detailed%20background&width=1200&height=500&seq=about-hero&orientation=landscape')`
          }}
        >
          <div className="container mx-auto px-4 text-white text-center">
            <h1 className="text-5xl font-bold mb-4">Our Story</h1>
            <p className="text-xl max-w-2xl mx-auto">
              Bringing you the freshest, most delicious fruits straight from farm to table since 2010
            </p>
          </div>
        </div>

        {/* Our Mission */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  We believe everyone deserves access to fresh, nutritious, and delicious fruits. 
                  Our mission is to connect local farmers with fruit lovers, ensuring quality and 
                  freshness while supporting sustainable agriculture practices.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-16">
                <div className="text-center p-6 bg-green-50 rounded-xl">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-leaf-line text-white w-8 h-8 flex items-center justify-center"></i>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">100% Organic</h3>
                  <p className="text-gray-600">All our fruits are certified organic, grown without harmful pesticides or chemicals.</p>
                </div>

                <div className="text-center p-6 bg-blue-50 rounded-xl">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-truck-line text-white w-8 h-8 flex items-center justify-center"></i>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Fast Delivery</h3>
                  <p className="text-gray-600">Same-day delivery available. Your fruits arrive fresh within 24 hours of harvest.</p>
                </div>

                <div className="text-center p-6 bg-orange-50 rounded-xl">
                  <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-heart-line text-white w-8 h-8 flex items-center justify-center"></i>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Local Support</h3>
                  <p className="text-gray-600">We partner with local farmers, supporting communities and ensuring fair trade.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl font-bold text-gray-900 mb-6">From Humble Beginnings</h2>
                  <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                    Founded in 2010 by Maria and Carlos Rodriguez, our journey began with a simple farmers market stand. 
                    Frustrated by the lack of truly fresh, organic fruits in their community, they decided to connect 
                    directly with local farmers.
                  </p>
                  <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                    What started as a weekend venture has grown into a thriving business serving thousands of 
                    families across the region. We've maintained our commitment to quality, freshness, and 
                    supporting local agriculture.
                  </p>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Today, we work with over 50 local farms, ensuring a diverse selection of seasonal fruits 
                    while maintaining the highest quality standards.
                  </p>
                </div>
                <div className="relative">
                  <img
                    src="https://readdy.ai/api/search-image?query=Happy%20family%20of%20farmers%20in%20fruit%20orchard%2C%20smiling%20couple%20holding%20fresh%20fruits%2C%20natural%20lighting%2C%20warm%20atmosphere%2C%20authentic%20farming%20scene%2C%20detailed%20portrait%20photography%2C%20high%20quality&width=600&height=400&seq=founders-story&orientation=landscape"
                    alt="Founders Story"
                    className="rounded-xl shadow-lg object-cover w-full h-96"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Meet Our Team</h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <img
                    src="https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20middle-aged%20Hispanic%20woman%2C%20friendly%20smile%2C%20business%20casual%20attire%2C%20natural%20lighting%2C%20clean%20background%2C%20high%20quality%20headshot%20photography&width=300&height=300&seq=maria-rodriguez&orientation=squarish"
                    alt="Maria Rodriguez"
                    className="w-48 h-48 rounded-full mx-auto mb-4 object-cover object-top"
                  />
                  <h3 className="text-xl font-semibold mb-2">Maria Rodriguez</h3>
                  <p className="text-green-600 font-medium mb-3">Co-Founder & CEO</p>
                  <p className="text-gray-600">Passionate about connecting communities with fresh, healthy produce and sustainable farming practices.</p>
                </div>

                <div className="text-center">
                  <img
                    src="https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20middle-aged%20Hispanic%20man%2C%20warm%20smile%2C%20business%20casual%20shirt%2C%20natural%20lighting%2C%20clean%20background%2C%20high%20quality%20headshot%20photography&width=300&height=300&seq=carlos-rodriguez&orientation=squarish"
                    alt="Carlos Rodriguez"
                    className="w-48 h-48 rounded-full mx-auto mb-4 object-cover object-top"
                  />
                  <h3 className="text-xl font-semibold mb-2">Carlos Rodriguez</h3>
                  <p className="text-green-600 font-medium mb-3">Co-Founder & Operations Director</p>
                  <p className="text-gray-600">Expert in supply chain management with 20 years of experience in agricultural distribution.</p>
                </div>

                <div className="text-center">
                  <img
                    src="https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20young%20Asian%20woman%2C%20confident%20smile%2C%20modern%20business%20attire%2C%20natural%20lighting%2C%20clean%20background%2C%20high%20quality%20headshot%20photography&width=300&height=300&seq=sarah-chen&orientation=squarish"
                    alt="Sarah Chen"
                    className="w-48 h-48 rounded-full mx-auto mb-4 object-cover object-top"
                  />
                  <h3 className="text-xl font-semibold mb-2">Sarah Chen</h3>
                  <p className="text-green-600 font-medium mb-3">Quality Assurance Manager</p>
                  <p className="text-gray-600">Ensures every fruit meets our strict quality standards before reaching your table.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-green-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-bold text-gray-900 mb-12">Our Values</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-4 text-green-700">Sustainability</h3>
                  <p className="text-gray-600">We're committed to environmentally responsible practices, from organic farming to eco-friendly packaging.</p>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-4 text-green-700">Quality First</h3>
                  <p className="text-gray-600">Every fruit is hand-selected and quality-checked to ensure you receive only the best produce.</p>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-4 text-green-700">Community Support</h3>
                  <p className="text-gray-600">We believe in supporting local farmers and contributing to the economic growth of our communities.</p>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-4 text-green-700">Customer Satisfaction</h3>
                  <p className="text-gray-600">Your happiness is our priority. We stand behind every product with our 100% satisfaction guarantee.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
