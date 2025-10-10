import React, { useState } from 'react';
import { Download, Plus, Trash2 } from 'lucide-react';

const PDFGenerator = () => {
  // Rutas a las imágenes locales
  const logo = '/logo.png';
  const firma = '/firma.png';
  
  const [modo, setModo] = useState('millan'); // 'millan' o 'general'
  const [formData, setFormData] = useState({
    inm: '',
    servicio: '',
    fechaCotizacion: '',
    direccion: '',
    cliente: '',
    items: [{ descripcion: '', valor: '' }]
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = value;
    setFormData(prev => ({ ...prev, items: newItems }));
  };

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { descripcion: '', valor: '' }]
    }));
  };

  const removeItem = (index) => {
    if (formData.items.length > 1) {
      const newItems = formData.items.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, items: newItems }));
    }
  };

  const formatCurrency = (value) => {
    const numValue = parseFloat(value) * 1000;
    return `$${numValue.toLocaleString('es-CO')}`;
  };

  const calculateTotal = () => {
    return formData.items.reduce((sum, item) => {
      return sum + (parseFloat(item.valor) || 0);
    }, 0);
  };

  const generatePDF = () => {
    const printWindow = window.open('', '_blank');
    const total = calculateTotal();
    const inm = formData.inm || 'XXXX';
    const clienteName = modo === 'millan' ? 'INMOBILIARIA MILLAN Y ASOCIADOS' : (formData.cliente || 'CLIENTE NO ESPECIFICADO');
    
    const itemsHTML = formData.items.map((item, index) => `
      <tr>
        <td style="border: 1px solid #000; padding: 8px; text-align: center; font-size: 12px;">${index + 1}</td>
        <td style="border: 1px solid #000; padding: 8px; font-size: 12px;">${item.descripcion}</td>
        <td style="border: 1px solid #000; padding: 8px; text-align: center; font-size: 12px;">Glob</td>
        <td style="border: 1px solid #000; padding: 8px; text-align: center; font-size: 12px;">1</td>
        <td style="border: 1px solid #000; padding: 8px; text-align: right; font-size: 12px;">${formatCurrency(item.valor)}</td>
      </tr>
    `).join('');

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Propuesta Económica - INM ${inm}</title>
        <style>
          @page { 
            margin: 0.5cm;
            size: letter;
          }
          body { 
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 15px;
          }
          .container {
            border: 3px solid #000;
            padding: 0;
          }
          .header-row {
            display: flex;
            border-bottom: 2px solid #000;
          }
          .logo-cell {
            width: 40%;
            border-right: 2px solid #000;
            padding: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .logo-cell img {
            max-width: 200px;
            max-height: 80px;
          }
          .header-info {
            width: 60%;
            display: flex;
            flex-direction: column;
          }
          .header-title {
            border-bottom: 2px solid #000;
            padding: 8px;
            text-align: center;
            font-weight: bold;
            font-size: 16px;
          }
          .header-subtitle {
            border-bottom: 2px solid #000;
            padding: 8px;
            text-align: center;
            font-weight: bold;
            font-size: 15px;
          }
          .header-meta {
            display: flex;
            height: 45px;
          }
          .header-meta > div {
            flex: 1;
            border-right: 2px solid #000;
            padding: 8px;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }
          .header-meta > div:last-child {
            border-right: none;
          }
          .header-meta-label {
            font-weight: bold;
            font-size: 11px;
            text-align: center;
          }
          .header-meta-value {
            font-size: 11px;
            text-align: center;
          }
          .info-table {
            width: 100%;
          }
          .info-row {
            display: flex;
            border-bottom: 2px solid #000;
          }
          .info-row:last-of-type {
            border-bottom: none;
          }
          .info-label {
            width: 30%;
            background-color: #B4C7E7;
            font-weight: bold;
            padding: 10px;
            border-right: 2px solid #000;
            font-size: 13px;
          }
          .info-value {
            width: 70%;
            padding: 10px;
            font-size: 13px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 0;
          }
          .table-header {
            background-color: #B4C7E7;
            font-weight: bold;
            font-size: 12px;
          }
          .total-row {
            background-color: #B4C7E7;
            font-weight: bold;
            font-size: 13px;
          }
          .footer {
            margin-top: 30px;
            padding: 0 10px;
          }
          .garantia {
            font-weight: bold;
            font-size: 12px;
            margin-bottom: 30px;
          }
          .firma-section {
            text-align: center;
            margin-top: 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .firma-section img {
            max-width: 200px;
            max-height: 60px;
            margin-bottom: 5px;
            display: block;
          }
          .firma-nombre {
            font-weight: bold;
            font-size: 12px;
            margin-top: 5px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header-row">
            <div class="logo-cell">
              <img src="${logo}" alt="Logo Configas" onerror="this.style.display='none'">
            </div>
            <div class="header-info">
              <div class="header-title">CONFIGAS</div>
              <div class="header-subtitle">PROPUESTA ECONÓMICA</div>
              <div class="header-meta">
                <div>
                  <div class="header-meta-label">VERSIÓN</div>
                  <div class="header-meta-value">0</div>
                </div>
                <div>
                  <div class="header-meta-label">INM</div>
                  <div class="header-meta-value">${formData.inm}</div>
                </div>
                <div>
                  <div class="header-meta-label">PÁGINA</div>
                  <div class="header-meta-value">1 DE 1</div>
                </div>
              </div>
            </div>
          </div>

          <div class="info-table">
            <div class="info-row">
              <div class="info-label">CLIENTE</div>
              <div class="info-value">${clienteName}</div>
            </div>
            <div class="info-row">
              <div class="info-label">DIRECCION</div>
              <div class="info-value">${formData.direccion}</div>
            </div>
            <div class="info-row">
              <div class="info-label">OBJETO DEL PROCESO</div>
              <div class="info-value">REPARACIONES LOCATIVAS</div>
            </div>
            <div class="info-row">
              <div class="info-label">VALIDEZ DE LA OFERTA</div>
              <div class="info-value">30 DÍAS</div>
            </div>
            <div class="info-row">
              <div class="info-label">SERVICIO:</div>
              <div class="info-value">${formData.servicio}</div>
            </div>
            <div class="info-row">
              <div class="info-label">TIEMPO DE ENTREGA</div>
              <div class="info-value">A CONVENIR</div>
            </div>
            <div class="info-row" style="border-bottom: 2px solid #000;">
              <div class="info-label">FECHA COTIZACION</div>
              <div class="info-value">${formData.fechaCotizacion}</div>
            </div>
          </div>

          <table>
            <tr class="table-header">
              <th style="border: 1px solid #000; padding: 8px; width: 8%;">ÍTEM</th>
              <th style="border: 1px solid #000; padding: 8px; width: 47%;">DESCRIPCIÓN</th>
              <th style="border: 1px solid #000; padding: 8px; width: 10%;">UND</th>
              <th style="border: 1px solid #000; padding: 8px; width: 12%;">CANTIDAD</th>
              <th style="border: 1px solid #000; padding: 8px; width: 23%;">VALOR TOTAL</th>
            </tr>
            ${itemsHTML}
            <tr class="total-row">
              <td colspan="4" style="border: 1px solid #000; padding: 8px; text-align: center; font-size: 13px;">TOTAL</td>
              <td style="border: 1px solid #000; padding: 8px; text-align: right; font-size: 13px;">${formatCurrency(total)}</td>
            </tr>
          </table>
        </div>

        <div class="footer">
          <div class="garantia">GARANTIA: 6 MESES MANO DE OBRA</div>
          <div class="firma-section">
            <img src="${firma}" alt="Firma" onerror="this.style.display='none'">
            <div class="firma-nombre">JAIME ZAPATA MEJÍA</div>
          </div>
        </div>

        <script>
          window.onload = function() {
            setTimeout(() => {
              window.print();
            }, 500);
          };
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Generador de Cotizaciones Configas
        </h1>

        {/* Selector de Modo */}
        <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border-2 border-blue-200">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">Modo de Cotización:</span>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setModo('millan')}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  modo === 'millan'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Millán
              </button>
              <button
                onClick={() => setModo('general')}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  modo === 'general'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                General
              </button>
            </div>
          </div>
        </div>

        {/* Formulario */}
        <div className="space-y-4 mb-6">
          {/* Campo de Cliente (solo en modo general) */}
          {modo === 'general' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre del Cliente *
              </label>
              <input
                type="text"
                value={formData.cliente}
                onChange={(e) => handleInputChange('cliente', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nombre completo del cliente"
              />
            </div>
          )}

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">INM</label>
              <input
                type="text"
                value={formData.inm}
                onChange={(e) => handleInputChange('inm', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="5822"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Servicio</label>
              <input
                type="text"
                value={formData.servicio}
                onChange={(e) => handleInputChange('servicio', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="1328"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fecha</label>
              <input
                type="text"
                value={formData.fechaCotizacion}
                onChange={(e) => handleInputChange('fechaCotizacion', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="26/09/2025"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Dirección Inmueble</label>
            <input
              type="text"
              value={formData.direccion}
              onChange={(e) => handleInputChange('direccion', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Kr 23 48 12 Apto 1702 Torre A Edificio 48 Living"
            />
          </div>
        </div>

        {/* Items */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold text-gray-800">Items de Cotización</h2>
            <button
              onClick={addItem}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
              <Plus size={16} />
              Agregar Item
            </button>
          </div>

          {formData.items.map((item, index) => (
            <div key={index} className="grid grid-cols-12 gap-3 mb-3 items-start">
              <div className="col-span-8">
                <input
                  type="text"
                  value={item.descripcion}
                  onChange={(e) => handleItemChange(index, 'descripcion', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Descripción del servicio"
                />
              </div>
              <div className="col-span-3">
                <input
                  type="number"
                  value={item.valor}
                  onChange={(e) => handleItemChange(index, 'valor', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Valor (sin 000)"
                />
              </div>
              <div className="col-span-1">
                <button
                  onClick={() => removeItem(index)}
                  disabled={formData.items.length === 1}
                  className="w-full px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  <Trash2 size={16} className="mx-auto" />
                </button>
              </div>
            </div>
          ))}

          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <div className="text-right">
              <span className="text-sm text-gray-600">Total: </span>
              <span className="text-xl font-bold text-blue-600">
                {formatCurrency(calculateTotal())}
              </span>
            </div>
          </div>
        </div>

        {/* Botón generar */}
        <button
          onClick={generatePDF}
          className="w-full py-4 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2 text-lg"
        >
          <Download size={24} />
          Generar PDF
        </button>
      </div>
    </div>
  );
};

export default PDFGenerator;