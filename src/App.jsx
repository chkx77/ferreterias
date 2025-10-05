import React, { useState, useEffect } from 'react';
import { Wrench, Hammer, Search, Phone, Mail, MapPin, Clock, ChevronRight, Facebook, Instagram, Truck, Shield, CreditCard, Award, Zap, Home, Drill, PaintBucket, Lightbulb, Settings, Package, AlertCircle, Star, TrendingUp, Calendar, Users, BadgePercent, FileText, ArrowRight } from 'lucide-react';

export default function FerreteriIndustrial() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [currentPromo, setCurrentPromo] = useState(0);

  const promocionesDestacadas = [
    {
      titulo: '30% OFF en Herramientas Eléctricas',
      descripcion: 'Taladros, amoladoras, sierras y más con descuentos increíbles',
      icono: Drill,
      color: 'from-orange-600 to-red-700',
      validez: 'Válido hasta el 31/10/2025',
      productos: ['Taladro Percutor 650W', 'Amoladora 4½"', 'Sierra Circular 7¼"']
    },
    {
      titulo: 'Oferta Especial en Pinturas',
      descripcion: '2x1 en pinturas látex de todas las marcas',
      icono: PaintBucket,
      color: 'from-purple-600 to-pink-700',
      validez: 'Válido hasta el 15/11/2025',
      productos: ['Látex Interior 20L', 'Látex Exterior 20L', 'Esmalte Sintético']
    },
    {
      titulo: 'Descuentos en Materiales de Construcción',
      descripcion: 'Hasta 25% OFF en cemento, arena, cal y más',
      icono: Home,
      color: 'from-blue-600 to-cyan-700',
      validez: 'Válido hasta el 20/11/2025',
      productos: ['Cemento Portland 50kg', 'Cal Hidratada 25kg', 'Arena fina x m³']
    },
    {
      titulo: 'Iluminación LED con Super Descuento',
      descripcion: 'Ahorrá en tu factura con nuestras lámparas LED',
      icono: Lightbulb,
      color: 'from-yellow-500 to-amber-700',
      validez: 'Válido hasta el 30/11/2025',
      productos: ['Lámpara LED 12W', 'Tubo LED T8 18W', 'Panel LED 24W']
    }
  ];

  const categorias = [
    {
      nombre: 'Herramientas Manuales',
      icon: Hammer,
      descripcion: 'Martillos, destornilladores, llaves, alicates y más',
      color: 'from-slate-600 to-slate-800',
      items: ['Juegos de destornilladores', 'Martillos profesionales', 'Llaves combinadas', 'Pinzas y alicates']
    },
    {
      nombre: 'Herramientas Eléctricas',
      icon: Drill,
      descripcion: 'Taladros, amoladoras, sierras y equipos profesionales',
      color: 'from-orange-600 to-orange-800',
      items: ['Taladros percutores', 'Amoladoras', 'Sierras circulares', 'Lijadoras orbitales']
    },
    {
      nombre: 'Electricidad',
      icon: Zap,
      descripcion: 'Cables, interruptores, tomacorrientes e iluminación',
      color: 'from-yellow-500 to-yellow-700',
      items: ['Cables y conductores', 'Llaves y tomas', 'Cajas eléctricas', 'Iluminación LED']
    },
    {
      nombre: 'Construcción',
      icon: Home,
      descripcion: 'Materiales para obra gruesa y terminaciones',
      color: 'from-blue-600 to-blue-800',
      items: ['Cemento y cal', 'Arena y piedra', 'Ladrillos y bloques', 'Hierros y mallas']
    },
    {
      nombre: 'Pinturería',
      icon: PaintBucket,
      descripcion: 'Pinturas, esmaltes, barnices y accesorios',
      color: 'from-purple-600 to-purple-800',
      items: ['Látex interior/exterior', 'Esmaltes sintéticos', 'Pinceles y rodillos', 'Fijadores y enduídos']
    },
    {
      nombre: 'Sanitarios y Plomería',
      icon: Settings,
      descripcion: 'Grifería, cañerías, accesorios de baño',
      color: 'from-cyan-600 to-cyan-800',
      items: ['Grifería completa', 'Caños y conexiones', 'Inodoros y bachas', 'Accesorios de baño']
    }
  ];

  const servicios = [
    {
      icon: Truck,
      titulo: 'Envío a Domicilio',
      descripcion: 'Entregamos tu material en el día dentro del radio urbano. Fletes para compras grandes.',
      detalles: ['Radio urbano: entrega el mismo día', 'Zonas alejadas: 24-48hs', 'Servicio de grúa para materiales pesados']
    },
    {
      icon: CreditCard,
      titulo: 'Financiación',
      descripcion: 'Múltiples opciones de pago y planes de financiación para tu comodidad.',
      detalles: ['Tarjetas de crédito en cuotas', 'Planes de ahorro', 'Descuentos por pago en efectivo']
    },
    {
      icon: Award,
      titulo: 'Asesoramiento Técnico',
      descripcion: 'Nuestro equipo de expertos te ayuda a calcular materiales y elegir herramientas.',
      detalles: ['Cálculo de materiales gratis', 'Consejos de aplicación', 'Soporte post-venta']
    },
    {
      icon: Shield,
      titulo: 'Garantía Oficial',
      descripcion: 'Trabajamos con las mejores marcas del mercado. Garantía en todos los productos.',
      detalles: ['Marcas líderes del mercado', 'Garantía escrita', 'Servicio técnico autorizado']
    }
  ];

  const marcas = [
    { nombre: 'Bosch', tipo: 'Herramientas' },
    { nombre: 'DeWalt', tipo: 'Herramientas' },
    { nombre: 'Makita', tipo: 'Herramientas' },
    { nombre: 'Stanley', tipo: 'Herramientas' },
    { nombre: 'Alba', tipo: 'Pinturas' },
    { nombre: 'Sinteplast', tipo: 'Pinturas' },
    { nombre: 'FV', tipo: 'Sanitarios' },
    { nombre: 'Ferrum', tipo: 'Sanitarios' },
    { nombre: 'Philips', tipo: 'Iluminación' },
    { nombre: 'Loma Negra', tipo: 'Construcción' }
  ];

  const novedades = [
    {
      fecha: '15 Oct 2025',
      titulo: 'Nueva Línea de Herramientas Inalámbricas',
      descripcion: 'Incorporamos la última tecnología en herramientas con baterías de litio de larga duración.',
      imagen: 'from-orange-500 to-orange-700'
    },
    {
      fecha: '08 Oct 2025',
      titulo: 'Ampliamos el Stock de Sanitarios',
      descripcion: 'Nuevos modelos de grifería y sanitarios de diseño moderno a precios increíbles.',
      imagen: 'from-blue-500 to-blue-700'
    },
    {
      fecha: '01 Oct 2025',
      titulo: 'Temporada de Pinturas',
      descripcion: 'Llegaron todas las marcas con nuevos colores y tecnología anti-moho.',
      imagen: 'from-purple-500 to-purple-700'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPromo((prev) => (prev + 1) % promocionesDestacadas.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header industrial mejorado */}
      <header className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-900 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50"></div>
        
        {/* Barra superior */}
        <div className="relative border-b border-white/10 bg-slate-900/50">
          <div className="max-w-7xl mx-auto px-6 py-2">
            <div className="flex flex-wrap justify-between items-center text-sm gap-4">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-slate-300">
                  <Phone className="w-4 h-4 text-orange-400" />
                  <span className="font-medium">(0341) 123-4567</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Mail className="w-4 h-4 text-orange-400" />
                  <span>ventas@ferreteriaindustrial.com</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <a href="https://facebook.com" className="text-slate-400 hover:text-white transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="https://instagram.com" className="text-slate-400 hover:text-white transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 group">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-700 rounded-xl flex items-center justify-center transform group-hover:rotate-6 transition-transform duration-300 shadow-2xl">
                  <Wrench className="w-11 h-11 text-white" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-lg">
                  <Hammer className="w-4 h-4 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-4xl font-bold tracking-tight">FERRETERÍA INDUSTRIAL</h1>
                <p className="text-orange-400 font-semibold tracking-wider">+25 AÑOS AL SERVICIO DEL CONSTRUCTOR</p>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-6">
              <div className="text-right">
                <p className="text-slate-400 text-sm">Horario de Atención</p>
                <p className="text-white font-bold">Lun-Sáb: 8:00 - 20:00</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navegación mejorada */}
      <nav className="bg-white border-b-4 border-orange-500 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-center overflow-x-auto">
            {[
              { id: 'inicio', label: 'Inicio', icon: Home },
              { id: 'promociones', label: 'Promociones', icon: BadgePercent },
              { id: 'productos', label: 'Productos y Rubros', icon: Package },
              { id: 'servicios', label: 'Servicios', icon: Truck },
              { id: 'nosotros', label: 'Nosotros', icon: Users },
              { id: 'contacto', label: 'Contacto', icon: MapPin }
            ].map(section => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex items-center gap-2 px-6 py-4 text-sm font-bold transition-all uppercase tracking-wide relative ${
                    activeSection === section.id
                      ? 'text-orange-600'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {section.label}
                  {activeSection === section.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-600 to-orange-400" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Contenido principal */}
      <main>
        {/* Inicio */}
        {activeSection === 'inicio' && (
          <div>
            {/* Hero Banner con promoción rotativa */}
            <div className="relative h-[600px] overflow-hidden">
              {promocionesDestacadas.map((promo, idx) => {
                const Icon = promo.icono;
                return (
                  <div
                    key={idx}
                    className={`absolute inset-0 transition-opacity duration-1000 ${
                      idx === currentPromo ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{ background: `linear-gradient(135deg, ${promo.color.split(' ')[1]} 0%, ${promo.color.split(' ')[3]} 100%)` }}
                  >
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="relative max-w-7xl mx-auto px-6 h-full flex items-center">
                      <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-8">
                          <BadgePercent className="w-6 h-6 text-white" />
                          <span className="text-white font-bold text-lg tracking-wider">OFERTA ESPECIAL</span>
                        </div>
                        <h2 className="text-7xl font-black text-white mb-6 drop-shadow-2xl leading-tight">
                          {promo.titulo}
                        </h2>
                        <p className="text-3xl text-white/90 mb-4 drop-shadow-lg font-semibold">
                          {promo.descripcion}
                        </p>
                        <div className="inline-block bg-yellow-400 text-slate-900 px-6 py-2 rounded-lg font-bold mb-8">
                          {promo.validez}
                        </div>
                        <div className="flex flex-wrap gap-4">
                          <button 
                            onClick={() => setActiveSection('promociones')}
                            className="bg-white text-slate-900 px-10 py-5 rounded-xl font-black text-lg transition-all shadow-2xl hover:shadow-3xl hover:scale-105 flex items-center gap-3"
                          >
                            Ver Todas las Ofertas
                            <ArrowRight className="w-6 h-6" />
                          </button>
                          <button className="bg-white/10 hover:bg-white/20 text-white px-10 py-5 rounded-xl font-bold text-lg transition-all backdrop-blur-sm border-2 border-white/30">
                            Contactar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              
              {/* Indicadores */}
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10">
                {promocionesDestacadas.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentPromo(idx)}
                    className={`h-3 rounded-full transition-all duration-300 ${
                      idx === currentPromo ? 'bg-white w-16' : 'bg-white/40 w-3 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-20">
              {/* Introducción */}
              <div className="text-center mb-20">
                <div className="inline-block bg-orange-100 text-orange-700 px-6 py-2 rounded-full font-bold mb-6">
                  SOMOS EXPERTOS EN FERRETERÍA
                </div>
                <h2 className="text-5xl font-black text-slate-800 mb-6">
                  Todo lo que Necesitás<br/>para tu Obra o Proyecto
                </h2>
                <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                  Más de 25 años abasteciendo a profesionales y particulares con productos de primera calidad, asesoramiento experto y los mejores precios del mercado.
                </p>
              </div>

              {/* Estadísticas */}
              <div className="grid md:grid-cols-4 gap-8 mb-20">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-700 rounded-2xl mb-4 shadow-xl">
                    <Award className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-5xl font-black text-slate-800 mb-2">+25</div>
                  <p className="text-slate-600 font-semibold">Años de Experiencia</p>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl mb-4 shadow-xl">
                    <Package className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-5xl font-black text-slate-800 mb-2">+10K</div>
                  <p className="text-slate-600 font-semibold">Productos en Stock</p>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-green-700 rounded-2xl mb-4 shadow-xl">
                    <Users className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-5xl font-black text-slate-800 mb-2">+5K</div>
                  <p className="text-slate-600 font-semibold">Clientes Satisfechos</p>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl mb-4 shadow-xl">
                    <TrendingUp className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-5xl font-black text-slate-800 mb-2">100%</div>
                  <p className="text-slate-600 font-semibold">Calidad Garantizada</p>
                </div>
              </div>

              {/* Últimas novedades */}
              <div className="mb-20">
                <div className="text-center mb-12">
                  <h3 className="text-4xl font-black text-slate-800 mb-4">Últimas Novedades</h3>
                  <div className="w-24 h-2 bg-gradient-to-r from-orange-600 to-orange-400 mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  {novedades.map((novedad, idx) => (
                    <div key={idx} className="group bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-slate-100 hover:border-orange-300">
                      <div className="h-56" style={{ background: `linear-gradient(135deg, ${novedad.imagen.split(' ')[1]} 0%, ${novedad.imagen.split(' ')[3]} 100%)` }}>
                        <div className="h-full flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-all">
                          <Calendar className="w-20 h-20 text-white/80" />
                        </div>
                      </div>
                      <div className="p-8">
                        <div className="inline-block bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-bold mb-4">
                          {novedad.fecha}
                        </div>
                        <h4 className="text-2xl font-bold text-slate-800 mb-3 group-hover:text-orange-600 transition-colors">
                          {novedad.titulo}
                        </h4>
                        <p className="text-slate-600 leading-relaxed">
                          {novedad.descripcion}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Promociones */}
        {activeSection === 'promociones' && (
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-full font-black text-lg mb-6 shadow-xl">
                <BadgePercent className="w-7 h-7" />
                OFERTAS Y PROMOCIONES VIGENTES
              </div>
              <h2 className="text-6xl font-black text-slate-800 mb-6">
                Aprovechá Nuestros<br />Descuentos Especiales
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Encontrá las mejores ofertas en herramientas, materiales y todo lo que necesitás
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {promocionesDestacadas.map((promo, idx) => {
                const Icon = promo.icono;
                return (
                  <div key={idx} className="group relative bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border-2 border-slate-100 hover:border-orange-400">
                    <div className={`h-72 bg-gradient-to-br ${promo.color} relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA4KSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
                      <div className="relative h-full flex items-center justify-center">
                        <Icon className="w-32 h-32 text-white/40" />
                      </div>
                      <div className="absolute top-6 right-6 bg-yellow-400 text-slate-900 px-6 py-2 rounded-full font-black text-lg shadow-xl rotate-3">
                        OFERTA
                      </div>
                    </div>
                    <div className="p-8">
                      <h3 className="text-3xl font-black text-slate-800 mb-4 group-hover:text-orange-600 transition-colors">
                        {promo.titulo}
                      </h3>
                      <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                        {promo.descripcion}
                      </p>
                      <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-r-lg mb-6">
                        <p className="text-sm font-bold text-orange-700">{promo.validez}</p>
                      </div>
                      <div className="space-y-2 mb-6">
                        <p className="font-bold text-slate-700">Productos incluidos:</p>
                        {promo.productos.map((producto, pidx) => (
                          <div key={pidx} className="flex items-center gap-2 text-slate-600">
                            <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
                            <span>{producto}</span>
                          </div>
                        ))}
                      </div>
                      <button className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center gap-2">
                        <Phone className="w-5 h-5" />
                        Consultar Promoción
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Aviso importante */}
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-10 text-white text-center shadow-2xl">
              <AlertCircle className="w-16 h-16 mx-auto mb-6 opacity-90" />
              <h3 className="text-3xl font-bold mb-4">¡Consultá por Promociones Exclusivas!</h3>
              <p className="text-xl mb-6 text-blue-50">
                Tenemos ofertas especiales para contratistas y compras mayoristas.<br />
                Llamanos o visitanos para conocer todos los descuentos disponibles.
              </p>
              <div className="flex justify-center gap-4">
                <button className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all shadow-xl flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  (0341) 123-4567
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Productos y Rubros */}
        {activeSection === 'productos' && (
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="text-center mb-16">
              <h2 className="text-6xl font-black text-slate-800 mb-6">
                Nuestros Rubros
              </h2>
              <div className="w-24 h-2 bg-gradient-to-r from-orange-600 to-orange-400 mx-auto rounded-full mb-8"></div>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Contamos con más de 10,000 productos de las mejores marcas del mercado. Todo lo que necesitás en un solo lugar.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {categorias.map((categoria, idx) => {
                const Icon = categoria.icon;
                return (
                  <div key={idx} className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-slate-100 hover:border-orange-300">
                    <div className={`h-64 bg-gradient-to-br ${categoria.color} relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA4KSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
                      <div className="relative h-full flex items-center justify-center">
                        <Icon className="w-32 h-32 text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-500" />
                      </div>
                    </div>
                    <div className="p-8">
                      <h3 className="text-2xl font-black text-slate-800 mb-3 group-hover:text-orange-600 transition-colors">
                        {categoria.nombre}
                      </h3>
                      <p className="text-slate-600 mb-6 leading-relaxed">
                        {categoria.descripcion}
                      </p>
                      <div className="space-y-2">
                        {categoria.items.map((item, iidx) => (
                          <div key={iidx} className="flex items-center gap-2 text-sm text-slate-700">
                            <ChevronRight className="w-4 h-4 text-orange-500" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Marcas que trabajamos */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-12 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
              <div className="relative">
                <div className="text-center mb-12">
                  <h3 className="text-4xl font-black mb-4">Marcas Líderes</h3>
                  <p className="text-slate-300 text-lg">Trabajamos con las mejores marcas del mercado</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                  {marcas.map((marca, idx) => (
                    <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all group">
                      <div className="text-2xl font-black mb-2 group-hover:text-orange-400 transition-colors">{marca.nombre}</div>
                      <div className="text-sm text-slate-400">{marca.tipo}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Servicios */}
        {activeSection === 'servicios' && (
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="text-center mb-16">
              <h2 className="text-6xl font-black text-slate-800 mb-6">
                Nuestros Servicios
              </h2>
              <div className="w-24 h-2 bg-gradient-to-r from-orange-600 to-orange-400 mx-auto rounded-full mb-8"></div>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Más que una ferretería, somos tu socio en cada proyecto
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {servicios.map((servicio, idx) => {
                const Icon = servicio.icon;
                return (
                  <div key={idx} className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-slate-100 hover:border-orange-300">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-orange-100 to-transparent rounded-full -mr-24 -mt-24 group-hover:scale-150 transition-transform duration-500"></div>
                    <div className="relative p-10">
                      <div className="flex items-start gap-6 mb-6">
                        <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-orange-600 to-orange-800 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-xl">
                          <Icon className="w-10 h-10 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-3xl font-black text-slate-800 mb-3 group-hover:text-orange-600 transition-colors">
                            {servicio.titulo}
                          </h3>
                          <p className="text-lg text-slate-600 leading-relaxed">
                            {servicio.descripcion}
                          </p>
                        </div>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-6">
                        <ul className="space-y-3">
                          {servicio.detalles.map((detalle, didx) => (
                            <li key={didx} className="flex items-start gap-3 text-slate-700">
                              <Star className="w-5 h-5 text-orange-500 fill-orange-500 flex-shrink-0 mt-0.5" />
                              <span>{detalle}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA para asesoramiento */}
            <div className="bg-gradient-to-br from-orange-600 via-orange-700 to-red-700 rounded-3xl p-12 md:p-16 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA4KSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>
              <div className="relative text-center max-w-4xl mx-auto">
                <Award className="w-24 h-24 mx-auto mb-8 opacity-90" />
                <h3 className="text-5xl font-black mb-6">¿Necesitás Asesoramiento?</h3>
                <p className="text-2xl mb-10 text-orange-100 leading-relaxed">
                  Nuestro equipo de expertos está listo para ayudarte con tu proyecto. Cálculo de materiales, elección de herramientas y todo lo que necesites.
                </p>
                <div className="flex flex-wrap justify-center gap-6">
                  <button className="bg-white text-orange-700 px-10 py-5 rounded-xl font-black text-lg transition-all shadow-2xl hover:shadow-3xl hover:scale-105 flex items-center gap-3">
                    <Phone className="w-6 h-6" />
                    Llamar Ahora
                  </button>
                  <button 
                    onClick={() => setActiveSection('contacto')}
                    className="bg-white/10 hover:bg-white/20 text-white px-10 py-5 rounded-xl font-bold text-lg transition-all backdrop-blur-sm border-2 border-white/30 flex items-center gap-3"
                  >
                    <Mail className="w-6 h-6" />
                    Enviar Consulta
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Nosotros */}
        {activeSection === 'nosotros' && (
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="text-center mb-16">
              <h2 className="text-6xl font-black text-slate-800 mb-6">
                Nuestra Historia
              </h2>
              <div className="w-24 h-2 bg-gradient-to-r from-orange-600 to-orange-400 mx-auto rounded-full mb-8"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <div className="bg-gradient-to-br from-orange-600 to-orange-800 rounded-3xl h-96 flex items-center justify-center shadow-2xl">
                  <Wrench className="w-48 h-48 text-white/30" />
                </div>
              </div>
              <div>
                <div className="inline-block bg-orange-100 text-orange-700 px-6 py-2 rounded-full font-bold mb-6">
                  DESDE 1999
                </div>
                <h3 className="text-4xl font-black text-slate-800 mb-6">
                  Más de 25 Años al Servicio del Constructor
                </h3>
                <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
                  <p>
                    Ferretería Industrial nació en 1999 con el objetivo de brindar a profesionales y particulares un servicio integral en materiales de construcción y herramientas.
                  </p>
                  <p>
                    A lo largo de estos años hemos crecido junto a nuestros clientes, ampliando constantemente nuestro stock y servicios para satisfacer todas las necesidades del rubro.
                  </p>
                  <p>
                    Hoy somos reconocidos por nuestra calidad, variedad y sobre todo, por el asesoramiento personalizado que brindamos en cada proyecto.
                  </p>
                </div>
              </div>
            </div>

            {/* Valores */}
            <div className="bg-white rounded-3xl p-12 shadow-xl border-2 border-slate-100 mb-16">
              <h3 className="text-4xl font-black text-slate-800 mb-12 text-center">Nuestros Valores</h3>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl mb-6 shadow-xl">
                    <Shield className="w-10 h-10 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-800 mb-3">Calidad</h4>
                  <p className="text-slate-600">Solo trabajamos con las mejores marcas y productos garantizados</p>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-green-700 rounded-2xl mb-6 shadow-xl">
                    <Award className="w-10 h-10 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-800 mb-3">Confianza</h4>
                  <p className="text-slate-600">Más de 25 años nos respaldan como la ferretería de tu confianza</p>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-700 rounded-2xl mb-6 shadow-xl">
                    <Users className="w-10 h-10 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-800 mb-3">Servicio</h4>
                  <p className="text-slate-600">Atención personalizada y asesoramiento profesional en cada compra</p>
                </div>
              </div>
            </div>

            {/* Equipo */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-12 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
              <div className="relative text-center">
                <h3 className="text-4xl font-black mb-6">Nuestro Compromiso</h3>
                <p className="text-2xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                  "Trabajamos cada día para ser la ferretería más completa y confiable de la región, ofreciendo productos de calidad, precios justos y un servicio que supere las expectativas de nuestros clientes."
                </p>
                <div className="inline-block bg-orange-600 px-8 py-3 rounded-full font-bold text-xl">
                  - La Familia de Ferretería Industrial
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Contacto */}
        {activeSection === 'contacto' && (
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="text-center mb-16">
              <h2 className="text-6xl font-black text-slate-800 mb-6">
                Contactanos
              </h2>
              <div className="w-24 h-2 bg-gradient-to-r from-orange-600 to-orange-400 mx-auto rounded-full mb-8"></div>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Estamos para ayudarte. Visitanos, llamanos o escribinos.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Información de contacto */}
              <div className="space-y-6">
                <div className="group relative bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-slate-100 hover:border-orange-300 overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-orange-100 to-transparent rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-500"></div>
                  <div className="relative flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-gradient-to-br from-orange-600 to-orange-800 text-white rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-xl">
                        <MapPin className="w-10 h-10" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-black text-slate-800 mb-3 text-2xl group-hover:text-orange-600 transition-colors">Dirección</h3>
                      <p className="text-slate-700 text-xl mb-2 font-semibold">Av. San Martín 1250</p>
                      <p className="text-slate-600 text-lg">Rosario, Santa Fe</p>
                      <p className="text-sm text-slate-500 mt-2">Entre calle Uruguay y Paraguay</p>
                    </div>
                  </div>
                </div>

                <div className="group relative bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-slate-100 hover:border-green-300 overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-green-100 to-transparent rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-500"></div>
                  <div className="relative flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-green-800 text-white rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-xl">
                        <Phone className="w-10 h-10" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-black text-slate-800 mb-3 text-2xl group-hover:text-green-600 transition-colors">Teléfonos</h3>
                      <p className="text-slate-700 text-xl mb-2 font-semibold">(0341) 123-4567</p>
                      <p className="text-slate-700 text-xl mb-2 font-semibold">(0341) 765-4321</p>
                      <p className="text-slate-600">WhatsApp: +54 9 341 123-4567</p>
                    </div>
                  </div>
                </div>

                <div className="group relative bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-slate-100 hover:border-blue-300 overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-100 to-transparent rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-500"></div>
                  <div className="relative flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-xl">
                        <Mail className="w-10 h-10" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-black text-slate-800 mb-3 text-2xl group-hover:text-blue-600 transition-colors">Email</h3>
                      <p className="text-slate-700 text-lg mb-2">ventas@ferreteriaindustrial.com</p>
                      <p className="text-slate-700 text-lg">info@ferreteriaindustrial.com</p>
                    </div>
                  </div>
                </div>

                {/* Horarios */}
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-10 rounded-3xl shadow-2xl text-white">
                  <div className="flex items-center gap-4 mb-8">
                    <Clock className="w-10 h-10 text-orange-400" />
                    <h3 className="font-black text-3xl">Horarios</h3>
                  </div>
                  <div className="space-y-5">
                    <div className="flex justify-between items-center py-4 border-b border-white/10">
                      <span className="text-slate-300 font-semibold text-lg">Lunes a Viernes</span>
                      <span className="text-orange-400 font-black text-lg">8:00 - 13:00 / 16:00 - 20:00</span>
                    </div>
                    <div className="flex justify-between items-center py-4 border-b border-white/10">
                      <span className="text-slate-300 font-semibold text-lg">Sábados</span>
                      <span className="text-orange-400 font-black text-lg">8:00 - 13:00 / 16:00 - 20:00</span>
                    </div>
                    <div className="flex justify-between items-center py-4">
                      <span className="text-slate-300 font-semibold text-lg">Domingos</span>
                      <span className="text-orange-400 font-black text-lg">9:00 - 13:00</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Formulario y mapa */}
              <div className="space-y-8">
                {/* Formulario */}
                <div className="bg-white p-10 rounded-3xl shadow-xl border-2 border-slate-100">
                  <h3 className="text-3xl font-black text-slate-800 mb-6">Envianos tu Consulta</h3>
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2 uppercase">Nombre Completo</label>
                      <input 
                        type="text" 
                        className="w-full px-5 py-4 rounded-xl border-2 border-slate-200 focus:border-orange-500 focus:outline-none transition-colors text-lg"
                        placeholder="Juan Pérez"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2 uppercase">Email</label>
                      <input 
                        type="email" 
                        className="w-full px-5 py-4 rounded-xl border-2 border-slate-200 focus:border-orange-500 focus:outline-none transition-colors text-lg"
                        placeholder="juan@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2 uppercase">Teléfono</label>
                      <input 
                        type="tel" 
                        className="w-full px-5 py-4 rounded-xl border-2 border-slate-200 focus:border-orange-500 focus:outline-none transition-colors text-lg"
                        placeholder="(0341) 123-4567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2 uppercase">Mensaje</label>
                      <textarea 
                        rows="5"
                        className="w-full px-5 py-4 rounded-xl border-2 border-slate-200 focus:border-orange-500 focus:outline-none transition-colors resize-none text-lg"
                        placeholder="Contanos qué necesitás..."
                      ></textarea>
                    </div>
                    <button className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white py-5 rounded-xl font-black text-lg transition-all shadow-xl hover:shadow-2xl hover:scale-105">
                      Enviar Consulta
                    </button>
                  </div>
                </div>

                {/* Mapa */}
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white hover:border-orange-300 transition-all">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3348.123456789!2d-60.6393!3d-32.9468!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzLCsDU2JzQ4LjUiUyA2MMKwMzgnMjEuNSJX!5e0!3m2!1ses!2sar!4v1234567890123!5m2!1ses!2sar"
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación Ferretería Industrial"
                  ></iframe>
                </div>
              </div>
            </div>

            {/* Información adicional */}
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-10 text-white shadow-2xl">
              <div className="flex items-start gap-6">
                <AlertCircle className="w-12 h-12 flex-shrink-0" />
                <div>
                  <h4 className="font-black text-2xl mb-4">Facilidades que Ofrecemos</h4>
                  <div className="grid md:grid-cols-2 gap-4 text-lg">
                    <div className="flex items-center gap-2">
                      <ChevronRight className="w-5 h-5" />
                      <span>Estacionamiento propio</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ChevronRight className="w-5 h-5" />
                      <span>Todas las tarjetas</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ChevronRight className="w-5 h-5" />
                      <span>Factura A y B</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ChevronRight className="w-5 h-5" />
                      <span>Entregas en el día</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ChevronRight className="w-5 h-5" />
                      <span>Descuentos mayoristas</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ChevronRight className="w-5 h-5" />
                      <span>Financiación disponible</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer industrial mejorado */}
      <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white mt-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Logo y descripción */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-700 rounded-xl flex items-center justify-center shadow-2xl">
                  <Wrench className="w-9 h-9 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-black">FERRETERÍA INDUSTRIAL</h3>
                  <p className="text-orange-400 text-sm font-bold tracking-wide">+25 AÑOS DE EXPERIENCIA</p>
                </div>
              </div>
              <p className="text-slate-400 leading-relaxed mb-6 text-lg">
                La ferretería más completa de la región. Calidad, variedad y el mejor servicio para profesionales y particulares.
              </p>
              <div className="flex gap-4">
                <a href="https://facebook.com" className="bg-slate-700 hover:bg-blue-600 p-4 rounded-xl transition-all duration-300 hover:scale-110 shadow-lg">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="https://instagram.com" className="bg-slate-700 hover:bg-pink-600 p-4 rounded-xl transition-all duration-300 hover:scale-110 shadow-lg">
                  <Instagram className="w-6 h-6" />
                </a>
              </div>
            </div>

            {/* Enlaces rápidos */}
            <div>
              <h4 className="text-xl font-black mb-6 text-orange-400">Navegación</h4>
              <ul className="space-y-3">
                {[
                  { id: 'inicio', label: 'Inicio' },
                  { id: 'promociones', label: 'Promociones' },
                  { id: 'productos', label: 'Productos' },
                  { id: 'servicios', label: 'Servicios' },
                  { id: 'nosotros', label: 'Nosotros' },
                  { id: 'contacto', label: 'Contacto' }
                ].map(section => (
                  <li key={section.id}>
                    <button 
                      onClick={() => setActiveSection(section.id)} 
                      className="text-slate-400 hover:text-orange-400 transition-colors flex items-center gap-2 font-medium"
                    >
                      <ChevronRight className="w-4 h-4" />
                      {section.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contacto rápido */}
            <div>
              <h4 className="text-xl font-black mb-6 text-orange-400">Contacto</h4>
              <ul className="space-y-4 text-slate-400">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 flex-shrink-0 mt-1 text-orange-500" />
                  <div>
                    <p className="font-semibold text-white">Dirección</p>
                    <span>Av. San Martín 1250<br />Rosario, Santa Fe</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 flex-shrink-0 mt-1 text-orange-500" />
                  <div>
                    <p className="font-semibold text-white">Teléfonos</p>
                    <span>(0341) 123-4567<br />(0341) 765-4321</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 flex-shrink-0 mt-1 text-orange-500" />
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <span className="text-sm">ventas@ferreteriaindustrial.com</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Línea divisoria */}
          <div className="border-t border-slate-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-slate-400">
                © 2025 Ferretería Industrial - Todos los derechos reservados
              </p>
              <p className="text-slate-500 text-sm">
                Diseñado para servir mejor a nuestros clientes
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Botón flotante de WhatsApp */}
      <a
        href="https://wa.me/5493411234567"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-5 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 z-50 group"
      >
        <Phone className="w-7 h-7" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-5 py-3 rounded-xl text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-2xl">
          ¡Consultanos por WhatsApp!
        </span>
      </a>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}