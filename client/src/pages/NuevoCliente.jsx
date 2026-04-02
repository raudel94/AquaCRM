import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { ArrowLeft, Save, User, MapPin, DollarSign, Package, AlertCircle } from 'lucide-react';

const NuevoCliente = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    telefono: '',
    email: '',
    direccion: '',
    ciudad: '',
    estado: '',
    zipCode: '',
    personasEnCasa: '',
    fechaVenta: new Date().toISOString().split('T')[0],
    numeroTienda: '',
    totalVenta: '',
    financeCompany: '',
    pagoMensual: '',
    interes: '',
    equiposOfrecidos: '',
    productosOfrecidos: '',
    promocion: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.post('/clientes', {
        ...formData,
        personasEnCasa: parseInt(formData.personasEnCasa) || 0,
        totalVenta: parseFloat(formData.totalVenta) || 0,
        pagoMensual: parseFloat(formData.pagoMensual) || 0,
        interes: parseFloat(formData.interes) || 0
      });
      navigate('/clientes');
    } catch (err) {
      setError(err.response?.data?.error || 'Error al crear cliente');
    } finally {
      setLoading(false);
    }
  };

  const InputField = ({ label, name, type = 'text', required = false, placeholder, ...props }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={formData[name]}
        onChange={handleChange}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-aqua-500 focus:border-aqua-500 outline-none transition"
        {...props}
      />
    </div>
  );

  const SectionTitle = ({ icon: Icon, title }) => (
    <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-200">
      <Icon className="h-5 w-5 text-aqua-600" />
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
    </div>
  );

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Nuevo Cliente</h1>
          <p className="text-gray-500 mt-1">Registra un nuevo cliente y su venta</p>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700">
          <AlertCircle className="h-5 w-5" />
          <span>{error}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Datos del Cliente */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <SectionTitle icon={User} title="Datos del Cliente" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <InputField label="Nombre" name="nombre" required placeholder="Nombre del cliente" />
            <InputField label="Apellido" name="apellido" required placeholder="Apellido del cliente" />
            <InputField label="Teléfono" name="telefono" type="tel" placeholder="(555) 123-4567" />
            <InputField label="Email" name="email" type="email" placeholder="cliente@email.com" />
            <InputField label="Personas en Casa" name="personasEnCasa" type="number" min="1" placeholder="4" />
          </div>
        </div>

        {/* Ubicación */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <SectionTitle icon={MapPin} title="Ubicación" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <InputField label="Dirección" name="direccion" placeholder="Calle y número" />
            </div>
            <InputField label="Ciudad" name="ciudad" placeholder="Ciudad" />
            <InputField label="Estado" name="estado" placeholder="Estado" />
            <InputField label="Código Postal" name="zipCode" placeholder="12345" />
          </div>
        </div>

        {/* Datos de Venta */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <SectionTitle icon={DollarSign} title="Datos de Venta" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <InputField label="Fecha de Venta" name="fechaVenta" type="date" />
            <InputField label="Número de Tienda" name="numeroTienda" placeholder="T001" />
            <InputField label="Total Venta ($)" name="totalVenta" type="number" step="0.01" placeholder="2500.00" />
            <InputField label="Finance Company" name="financeCompany" placeholder="Nombre de financiera" />
            <InputField label="Pago Mensual ($)" name="pagoMensual" type="number" step="0.01" placeholder="150.00" />
            <InputField label="Interés (%)" name="interes" type="number" step="0.01" placeholder="12.5" />
          </div>
        </div>

        {/* Productos */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <SectionTitle icon={Package} title="Productos y Promociones" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Equipos Ofrecidos
              </label>
              <textarea
                name="equiposOfrecidos"
                value={formData.equiposOfrecidos}
                onChange={handleChange}
                rows={3}
                placeholder="Sistema de filtración, suavizador..."
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-aqua-500 focus:border-aqua-500 outline-none transition resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Productos Ofrecidos
              </label>
              <textarea
                name="productosOfrecidos"
                value={formData.productosOfrecidos}
                onChange={handleChange}
                rows={3}
                placeholder="Filtros, cartuchos, sal..."
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-aqua-500 focus:border-aqua-500 outline-none transition resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Promoción Aplicada
              </label>
              <textarea
                name="promocion"
                value={formData.promocion}
                onChange={handleChange}
                rows={3}
                placeholder="Descuento, regalo, instalación gratis..."
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-aqua-500 focus:border-aqua-500 outline-none transition resize-none"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-aqua-600 hover:bg-aqua-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
          >
            <Save className="h-5 w-5" />
            {loading ? 'Guardando...' : 'Guardar Cliente'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default NuevoCliente;
