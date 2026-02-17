function StatCard({label, value, color}) {
  const labelStyle = {
    color: '#64748b"',
    marginTop: '0',
    fontSize: '12px',
  };

  const valueStyle = {
    padding: 20, 
    background: "#fff", 
    borderRadius: 8, 
    border: "1px solid #e2e8f0" 
  };

  const labelInnerDiv = 
  { 
    fontSize: 28, 
    fontWeight: 700, 
    color: color || "#1e293b" 
  };

  return (
     <div style={valueStyle}>
        <div style={labelInnerDiv}>{value}</div>
        <div style={labelStyle}>{label}</div>
    </div>
  );
}

export default StatCard;