export default function CostForm() {
  return (
    <div className="form-panel">
      <div className="panel-head">
        <div>
          <h2 className="section-title">Себестоимость</h2>
          <p className="section-desc">
            Переменные затраты на единицу продукции и метод расчёта себестоимости.
          </p>
        </div>
        <span className="section-tag open">Раздел открыт</span>
      </div>

      <div className="field-grid">
        <div className="field">
          <label>Метод учёта</label>
          <select className="select" defaultValue="direct">
            <option value="direct">Директ-костинг</option>
            <option value="full">Полная себестоимость</option>
          </select>
        </div>
        <div className="field">
          <label>Доля сырья в цене, %</label>
          <input className="input num" type="number" defaultValue={34} />
        </div>
        <div className="field">
          <label>Логистика на единицу, ₸</label>
          <input className="input num" type="number" defaultValue={18} />
        </div>
        <div className="field">
          <label>Потери и брак, %</label>
          <input className="input num" type="number" defaultValue={3} />
        </div>
        <div className="field">
          <label>Упаковка на единицу, ₸</label>
          <input className="input num" type="number" defaultValue={11} />
        </div>
        <div className="field">
          <label>Индексация затрат / год, %</label>
          <input className="input num" type="number" defaultValue={7} />
        </div>
      </div>

      <div className="callout">
        <div className="callout-row">
          <span>Средняя себестоимость единицы</span>
          <strong className="num">142 ₸</strong>
        </div>
        <div className="callout-row">
          <span>Валовая маржа</span>
          <strong className="num pos">61.4%</strong>
        </div>
      </div>
    </div>
  )
}
