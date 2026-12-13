export default {
  getFilas() {
    const rows = Select_public_conciliacion1.data || [];
    const prov = Select1.selectedOptionValue;
    const desde = DatePicker2.selectedDate ? moment(DatePicker2.selectedDate).format("YYYY-MM-DD") : null;
    const hasta = DatePicker3.selectedDate ? moment(DatePicker3.selectedDate).format("YYYY-MM-DD") : null;

    return rows.filter(r => {
      if (prov && r.cliente !== prov) return false;
      const f = r.fecha_movimiento ? moment(r.fecha_movimiento).format("YYYY-MM-DD") : null;
      if (desde && (!f || f < desde)) return false;
      if (hasta && (!f || f > hasta)) return false;
      return true;
    });
  }
}