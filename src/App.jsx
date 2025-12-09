function App() {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      
      <h1>My First React UI</h1>

      <img 
        src="https://picsum.photos/250"
        alt="sample"
        style={{ width: "250px", height: "250px", borderRadius: "10px" }}
      />

      <br /><br />

      <button 
        onClick={() => alert('Button Clicked!')}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "8px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Click Me
      </button>

    </div>
  );
}

export default App;
