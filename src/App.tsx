import Navbar from './components/Navbar';
import Button from './components/Button';
import Card from './components/Card';
import Input from './components/Input';
import { User } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow p-8 max-w-7xl mx-auto w-full space-y-12">

        {/* Section: Typography & Colors Intro */}
        <section>
          <h1 className="text-4xl font-bold mb-4">Muestra del Sistema de Diseño</h1>
          <p className="text-secondary max-w-2xl">
            Esta página demuestra los componentes de React estilados con Tailwind CSS usando la paleta de colores personalizada (Violeta/Zinc).
          </p>
        </section>

        {/* Section: Buttons */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold border-b pb-2">Botones</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-center text-sm text-secondary">Types</h3>
              <div className="flex flex-col gap-4 items-center">
                <span className="text-sm font-medium">Primary</span>
                <span className="text-sm font-medium">Secondary</span>
                <span className="text-sm font-medium">Danger</span>
                <span className="text-sm font-medium">Ghost</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-center text-sm text-secondary">Default</h3>
              <div className="flex flex-col gap-4 items-center">
                <Button variant="primary">Label</Button>
                <Button variant="secondary">Label</Button>
                <Button variant="danger">Label</Button>
                <Button variant="ghost">Label</Button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-center text-sm text-secondary">Hover (Simulated)</h3>
              <div className="flex flex-col gap-4 items-center">
                {/* Forced hover colors for demo purposes */}
                <button className="px-4 py-2 text-base rounded-lg font-medium text-white bg-primary-hover">Label</button>
                <button className="px-4 py-2 text-base rounded-lg font-medium text-white bg-secondary-hover">Label</button>
                <button className="px-4 py-2 text-base rounded-lg font-medium text-white bg-danger-hover">Label</button>
                <button className="px-4 py-2 text-base rounded-lg font-medium bg-gray-100 text-secondary">Label</button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-center text-sm text-secondary">Disabled</h3>
              <div className="flex flex-col gap-4 items-center">
                <Button variant="primary" disabled>Label</Button>
                <Button variant="secondary" disabled>Label</Button>
                <Button variant="danger" disabled>Label</Button>
                <Button variant="ghost" disabled>Label</Button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-center text-sm text-secondary">Focus (Ring)</h3>
              <div className="flex flex-col gap-4 items-center">
                {/* Forced focus styles for demo */}
                <button className="px-4 py-2 text-base rounded-lg font-medium text-white bg-primary ring-2 ring-primary ring-offset-2">Label</button>
                <button className="px-4 py-2 text-base rounded-lg font-medium text-white bg-secondary ring-2 ring-secondary ring-offset-2">Label</button>
                <button className="px-4 py-2 text-base rounded-lg font-medium text-white bg-danger ring-2 ring-danger ring-offset-2">Label</button>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Cards and Forms */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold border-b pb-2">Tarjetas y Formularios</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">

            {/* Profile Card */}
            <Card className="max-w-sm w-full mx-auto md:mx-0">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-32 h-32 bg-gray-300 rounded-full flex items-center justify-center text-gray-400">
                  <User size={64} />
                </div>
                <div className="w-24 h-4 bg-gray-200 rounded-full mx-auto"></div>
                <div className="w-full bg-secondary-focus text-white p-4 rounded-lg mt-4 text-left">
                  <p className="text-xs text-gray-300">Email</p>
                  <p className="font-medium">Nombre</p>
                  <div className="flex justify-end mt-2">
                    <Button variant="primary" size="sm">Edit</Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Login Form Card */}
            <div className="md:col-span-2 bg-secondary-focus text-white p-8 rounded-xl shadow-card grid gap-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold font-display">Formulario</h2>
                <Button variant="danger" className="w-auto">ERROR AL INICIAR SESION</Button>
              </div>

              <div className="space-y-4">
                <Input
                  label="Email"
                  placeholder="Enter your property address or postal code"
                  className="text-secondary"
                />
                <Input
                  label="Contraseña"
                  type="password"
                  placeholder="Enter your property address or postal code"
                  className="text-secondary"
                />
              </div>

              <div className="flex justify-end pt-4">
                <Button variant="primary" className="px-8">Send</Button>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-secondary text-white py-8 text-center text-sm">
        <p>© 2026 CrespiProject. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
