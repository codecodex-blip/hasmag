import { Button, Card, Header, Hero, ProductSlider, Footer } from '@/components';
import { ArrowRightIcon, CheckIcon, StarIcon, HeartIcon } from '@/components/icons';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <Hero />

      {/* Product Slider */}
      <ProductSlider />

      {/* Design System Showcase */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-hasmag-black mb-4">
              Design System Showcase
            </h2>
            <p className="text-lg text-hasmag-gray font-body">
              Featuring Montserrat headings, Lato body text, and our signature red accent
            </p>
          </div>

          {/* Typography Examples */}
          <div className="mb-16">
            <Card className="mb-8">
              <Card.Header>
                <h3 className="text-xl">Typography Scale</h3>
              </Card.Header>
              <Card.Content>
                <div className="space-y-6">
                  <div>
                    <h1 className="text-4xl font-heading font-bold text-hasmag-black mb-2">
                      Heading 1 - Montserrat Bold
                    </h1>
                    <p className="text-hasmag-gray font-body">
                      This is body text using Lato - perfect for readability and modern appeal.
                    </p>
                  </div>
                  <div>
                    <h2 className="text-3xl font-heading font-semibold text-hasmag-black mb-2">
                      Heading 2 - Montserrat Semibold
                    </h2>
                    <p className="text-hasmag-gray font-body">
                      Lato provides excellent readability for longer text content and maintains 
                      the industrial feel while being approachable.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-medium text-hasmag-black mb-2">
                      Heading 3 - Montserrat Medium
                    </h3>
                    <p className="text-hasmag-gray font-body">
                      The combination creates a perfect balance between strong industrial branding 
                      and user-friendly interface design.
                    </p>
                  </div>
                </div>
              </Card.Content>
            </Card>
          </div>

          {/* Button Variations */}
          <div className="mb-16">
            <Card>
              <Card.Header>
                <h3 className="text-xl">Button Components</h3>
              </Card.Header>
              <Card.Content>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-heading font-semibold text-hasmag-black mb-4">Primary Buttons</h4>
                    <div className="flex flex-wrap gap-4">
                      <Button size="sm">Small Button</Button>
                      <Button size="md">Medium Button</Button>
                      <Button size="lg">Large Button</Button>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-heading font-semibold text-hasmag-black mb-4">Button Variants</h4>
                    <div className="flex flex-wrap gap-4">
                      <Button variant="primary">Primary</Button>
                      <Button variant="secondary">Secondary</Button>
                      <Button variant="outline">Outline</Button>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-heading font-semibold text-hasmag-black mb-4">With Icons</h4>
                    <div className="flex flex-wrap gap-4">
                      <Button className="flex items-center gap-2">
                        <CheckIcon size={16} />
                        Success
                      </Button>
                      <Button variant="outline" className="flex items-center gap-2">
                        <StarIcon size={16} />
                        Featured
                      </Button>
                      <Button variant="secondary" className="flex items-center gap-2">
                        <HeartIcon size={16} />
                        Favorite
                      </Button>
                    </div>
                  </div>
                </div>
              </Card.Content>
            </Card>
          </div>

          {/* Card Variations */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <Card.Header>
                <h3 className="text-lg">Standard Card</h3>
              </Card.Header>
              <Card.Content>
                <p className="text-hasmag-gray mb-4">
                  This is a standard card with the signature red header and clean white content area.
                </p>
                <Button size="sm">Learn More</Button>
              </Card.Content>
            </Card>

            <Card variant="featured">
              <Card.Header>
                <h3 className="text-lg">Featured Card</h3>
              </Card.Header>
              <Card.Content>
                <p className="text-hasmag-gray mb-4">
                  Featured cards have enhanced styling with a red border accent and elevated shadow.
                </p>
                <Button size="sm">Get Started</Button>
              </Card.Content>
            </Card>

            <Card>
              <Card.Header>
                <h3 className="text-lg">Product Card</h3>
              </Card.Header>
              <Card.Content>
                <p className="text-hasmag-gray mb-4">
                  Perfect for showcasing products, services, or features with consistent branding.
                </p>
              </Card.Content>
              <Card.Footer>
                <Button variant="outline" className="w-full">
                  View Details
                </Button>
              </Card.Footer>
            </Card>
          </div>
        </div>
      </section>

      {/* Color Palette Section */}
      <section className="py-16 bg-hasmag-light-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-hasmag-black mb-4">
              Brand Color Palette
            </h2>
            <p className="text-lg text-hasmag-gray font-body">
              Our signature colors define the Hasmag industrial aesthetic
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-full h-24 bg-hasmag-red rounded-lg mb-4 shadow-md"></div>
              <h3 className="font-heading font-semibold text-hasmag-black">Hasmag Red</h3>
              <p className="text-sm text-hasmag-gray font-body">#d32f2f</p>
            </div>
            <div className="text-center">
              <div className="w-full h-24 bg-hasmag-black rounded-lg mb-4 shadow-md"></div>
              <h3 className="font-heading font-semibold text-hasmag-black">Hasmag Black</h3>
              <p className="text-sm text-hasmag-gray font-body">#222222</p>
            </div>
            <div className="text-center">
              <div className="w-full h-24 bg-hasmag-gray rounded-lg mb-4 shadow-md"></div>
              <h3 className="font-heading font-semibold text-hasmag-black">Hasmag Gray</h3>
              <p className="text-sm text-hasmag-gray font-body">#444444</p>
            </div>
            <div className="text-center">
              <div className="w-full h-24 bg-white border-2 border-gray-200 rounded-lg mb-4 shadow-md"></div>
              <h3 className="font-heading font-semibold text-hasmag-black">White</h3>
              <p className="text-sm text-hasmag-gray font-body">#ffffff</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
