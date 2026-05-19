import { useState, useEffect } from 'react'
import CalculatorForm from '../components/CalculatorForm'
import ResultCard from '../components/ResultCard'
import {
  getFromLocalStorage,
  saveToLocalStorage,
  storageKeys,
  calculateTotalBahan,
  calculateHPP,
  calculateJasa,
  calculateHargaJual,
  getCurrentDate,
} from '../utils/storage'
import jsPDF from 'jspdf'

export default function CalculatorPage() {
  const [items, setItems] = useState([])
  const [operationalCosts, setOperationalCosts] = useState({
    packing: '',
    lem: '',
    listrik: '',
    transport: '',
    lainnya: '',
  })
  const [result, setResult] = useState(null)

  // Load saved data on component mount
  useEffect(() => {
    const savedData = getFromLocalStorage('panda_calculator_data')
    if (savedData) {
      setItems(savedData.items || [])
      setOperationalCosts(savedData.operationalCosts || operationalCosts)
    }
  }, [])

  // Calculate result whenever items or operational costs change
  useEffect(() => {
    if (items.length > 0) {
      const totalBahan = calculateTotalBahan(items)
      const totalOperasional =
        (parseFloat(operationalCosts.packing) || 0) +
        (parseFloat(operationalCosts.lem) || 0) +
        (parseFloat(operationalCosts.listrik) || 0) +
        (parseFloat(operationalCosts.transport) || 0) +
        (parseFloat(operationalCosts.lainnya) || 0)

      const hpp = calculateHPP(totalBahan, totalOperasional)
      const jasa = calculateJasa(hpp)
      const hargaJual = calculateHargaJual(hpp)

      setResult({
        totalBahan,
        totalOperasional,
        hpp,
        jasa,
        hargaJual,
      })
    } else {
      setResult(null)
    }

    // Save to localStorage
    saveToLocalStorage('panda_calculator_data', {
      items,
      operationalCosts,
    })
  }, [items, operationalCosts])

  const handleSaveTemplate = (name, templateItems, costs) => {
    const templates = getFromLocalStorage(storageKeys.TEMPLATES, [])

    const totalBahan = calculateTotalBahan(templateItems)
    const totalOperasional =
      (parseFloat(costs.packing) || 0) +
      (parseFloat(costs.lem) || 0) +
      (parseFloat(costs.listrik) || 0) +
      (parseFloat(costs.transport) || 0) +
      (parseFloat(costs.lainnya) || 0)

    const hpp = calculateHPP(totalBahan, totalOperasional)
    const hargaJual = calculateHargaJual(hpp)

    const newTemplate = {
      id: Date.now(),
      name,
      items: templateItems,
      operationalCosts: costs,
      hpp,
      hargaJual,
      createdAt: getCurrentDate(),
    }

    templates.push(newTemplate)
    saveToLocalStorage(storageKeys.TEMPLATES, templates)
  }

  const handleSaveHistory = (name, calcResult) => {
    const history = getFromLocalStorage(storageKeys.HISTORY, [])

    const newHistory = {
      id: Date.now(),
      name,
      hpp: calcResult.hpp,
      hargaJual: calcResult.hargaJual,
      date: getCurrentDate(),
    }

    history.push(newHistory)
    saveToLocalStorage(storageKeys.HISTORY, history)
  }

  const handleExportPDF = () => {
    if (!result) return

    const doc = new jsPDF()
    const pageWidth = doc.internal.pageSize.getWidth()
    const pageHeight = doc.internal.pageSize.getHeight()
    let yPosition = 20

    // Header
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(20)
    doc.text('Panda Bouquet', 20, yPosition)
    doc.setFontSize(12)
    doc.setFont('helvetica', 'normal')
    doc.text('HPP Calculator', 20, yPosition + 10)

    yPosition += 30

    // Title
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('Laporan Perhitungan HPP', 20, yPosition)
    yPosition += 10

    // Date
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    doc.text(
      `Tanggal: ${new Date().toLocaleDateString('id-ID')}`,
      20,
      yPosition
    )
    yPosition += 15

    // Items table
    doc.setFont('helvetica', 'bold')
    doc.text('Daftar Bahan:', 20, yPosition)
    yPosition += 8

    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')

    items.forEach((item, index) => {
      const subtotal = (parseFloat(item.quantity) || 0) * (parseFloat(item.price) || 0)
      doc.text(
        `${index + 1}. ${item.nama} x ${item.quantity} @ Rp ${parseInt(item.price).toLocaleString('id-ID')} = Rp ${parseInt(subtotal).toLocaleString('id-ID')}`,
        25,
        yPosition
      )
      yPosition += 6

      if (yPosition > pageHeight - 30) {
        doc.addPage()
        yPosition = 20
      }
    })

    yPosition += 5

    // Results
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)
    doc.text('Ringkasan Perhitungan:', 20, yPosition)
    yPosition += 8

    doc.setFont('helvetica', 'normal')
    const summaryData = [
      [
        'Total Bahan',
        `Rp ${parseInt(result.totalBahan).toLocaleString('id-ID')}`,
      ],
      [
        'Total Operasional',
        `Rp ${parseInt(result.totalOperasional).toLocaleString('id-ID')}`,
      ],
      [
        'HPP (Harga Pokok Produksi)',
        `Rp ${parseInt(result.hpp).toLocaleString('id-ID')}`,
      ],
      [
        'Jasa/Profit (40%)',
        `Rp ${parseInt(result.jasa).toLocaleString('id-ID')}`,
      ],
      [
        'HARGA JUAL FINAL',
        `Rp ${parseInt(result.hargaJual).toLocaleString('id-ID')}`,
      ],
    ]

    summaryData.forEach(([label, value]) => {
      doc.text(label, 25, yPosition)
      doc.text(value, pageWidth - 30, yPosition, { align: 'right' })
      yPosition += 7
    })

    yPosition += 10

    // Footer
    doc.setFontSize(8)
    doc.setTextColor(150)
    doc.text(
      'Laporan ini dibuat oleh Panda Bouquet HPP Calculator',
      pageWidth / 2,
      pageHeight - 10,
      { align: 'center' }
    )

    doc.save(`HPP-Calculation-${new Date().toISOString().split('T')[0]}.pdf`)
  }

  return (
    <div className="space-y-8 fade-in">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-panda-dark mb-2">
          Kalkulator HPP Buket
        </h1>
        <p className="text-gray-600">
          Hitung harga pokok produksi buket Anda secara otomatis dan akurat
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Section */}
        <div className="lg:col-span-2">
          <CalculatorForm
            items={items}
            operationalCosts={operationalCosts}
            onItemsChange={setItems}
            onOperationalChange={setOperationalCosts}
            onSaveTemplate={handleSaveTemplate}
            onSaveHistory={handleSaveHistory}
            onExportPDF={handleExportPDF}
            result={result}
          />
        </div>

        {/* Result Section */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <h2 className="text-xl font-bold text-panda-dark mb-4">Hasil Perhitungan</h2>
            <ResultCard result={result} />
          </div>
        </div>
      </div>
    </div>
  )
}
