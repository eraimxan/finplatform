import { useState } from 'react'
import Icon from '../components/Icon.jsx'

const initialRows = [
  { name: 'Капучино 0.3л', price: 380, volume: 5400, growth: 8 },
  { name: 'Раф фисташковый', price: 460, volume: 3100, growth: 12 },
  { name: 'Круассан миндальный', price: 290, volume: 4200, growth: 6 },
]

export default function SalesForm() {
  const [rows, setRows] = useState(initialRows)

  function addRow() {
    setRows((r) => [...r, { name: 'Новая позиция', price: 0, volume: 0, growth: 0 }])
  }
  function removeRow(i) {
    setRows((r) => r.filter((_, idx) => idx !== i))
  }
  function update(i, key, val) {
    setRows((r) => r.map((row, idx) => (idx === i ? { ...row, [key]: val } : row)))
  }

  return (
    <div className="form-panel">
      <div className="panel-head">
        <div>
          <h2 className="section-title">Продажи</h2>
          <p className="section-desc">
            Опишите продуктовую линейку, цены и план продаж по годам.
          </p>
        </div>
        <span className="section-tag open">Раздел открыт</span>
      </div>

      <div className="field-grid">
        <div className="field">
          <label>Модель выручки</label>
          <select className="select" defaultValue="unit">
            <option value="unit">Поштучные продажи</option>
            <option value="sub">Подписочная модель</option>
            <option value="mix">Смешанная</option>
          </select>
        </div>
        <div className="field">
          <label>Валюта расчётов</label>
          <select className="select" defaultValue="kzt">
            <option value="kzt">Тенге (₸)</option>
            <option value="usd">Доллар США ($)</option>
            <option value="rub">Российский рубль (₽)</option>
          </select>
        </div>
        <div className="field">
          <label>Сезонность</label>
          <select className="select" defaultValue="med">
            <option value="none">Отсутствует</option>
            <option value="med">Умеренная</option>
            <option value="high">Высокая</option>
          </select>
        </div>
      </div>

      <div className="table-head-row">
        <h3 className="subhead">Продуктовая линейка</h3>
        <button className="btn btn-ghost btn-sm" onClick={addRow}>
          <Icon name="plus" size={15} strokeWidth={2.4} /> Добавить позицию
        </button>
      </div>

      <div className="data-table">
        <div className="dt-row dt-header">
          <span>Наименование</span>
          <span>Цена, ₸</span>
          <span>Объём / год</span>
          <span>Рост, %</span>
          <span />
        </div>
        {rows.map((row, i) => (
          <div className="dt-row" key={i}>
            <input
              className="input"
              value={row.name}
              onChange={(e) => update(i, 'name', e.target.value)}
            />
            <input
              className="input num"
              type="number"
              value={row.price}
              onChange={(e) => update(i, 'price', e.target.value)}
            />
            <input
              className="input num"
              type="number"
              value={row.volume}
              onChange={(e) => update(i, 'volume', e.target.value)}
            />
            <input
              className="input num"
              type="number"
              value={row.growth}
              onChange={(e) => update(i, 'growth', e.target.value)}
            />
            <button className="icon-btn danger" onClick={() => removeRow(i)} aria-label="Удалить строку">
              <Icon name="trash" size={17} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
