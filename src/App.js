
import ProfileCard from './components/profilecard'

function App() {
  
  const containerStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
    padding: "20px"
  };

  return (
    <div style={containerStyle}>
      <ProfileCard
        name="Nilaan"
        age={20}
        bio="Frontend Developer"
        image="https://img.buzzfeed.com/buzzfeed-static/static/2024-06/1/15/asset/bb36008c8025/sub-buzz-8947-1717257505-1.jpg?downsize=900:*&output-format=auto&output-quality=auto"
      />

      <ProfileCard
        name="kabi"
        age={20}
        bio="UI/UX Designer"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE6q6RMaU2wI89I71ZhJ-SZ6yoxxISiZhgvQ&s"
      />

      <ProfileCard
        name="Karthik"
        age={20}
        bio="React Developer"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUL_57u8W4_G-hJwXdvHAMKzjHTDP0n6bDsA&s"
      />

      <ProfileCard
        name="thuva"
        age={20}
        bio="Software Tester"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBouWuWvq-x7bRFH2TPuAGVhZlRa54DFVQ4Q&s"
      />

      <ProfileCard
        name="Vijay"
        age={20}
        bio="Backend Developer"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAJbR-Hage8mxHDpeYfdFycvPdtZOdWr8Xjg&s"
      />

      <ProfileCard
        name="sai"
        age={22}
        bio="Computer Science Student"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsjXBK-obNmjIukZDt7GoJ4xbRLR4q1owjDA&s"
      />

      <ProfileCard
        name="Suresh"
        age={20}
        bio="Project Manager"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyAiB2cFWWPCmwoBWK-8w3wsoWuyT2EtVy0w&s"
      />

      <ProfileCard
        name="saki"
        age={20}
        bio="Mobile App Developer"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw-y_l8oQjUpCUS5AjHxPK6aj6qO6WRMJa-Q&s"
      />

      <ProfileCard
        name="Rahul"
        age={20}
        bio="Full Stack Developer"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyAiB2cFWWPCmwoBWK-8w3wsoWuyT2EtVy0w&s"
      />

      <ProfileCard
        name="suji"
        age={20}
        bio="Digital Marketer"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzqDbsCvXCIVvbl50VBib1pl8YwDYB-KoXFg&s"
      />

      <ProfileCard
        name="sneha"
        age={20}
        bio="DevOps Engineer"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaEqAtTfclS9IY3yUNMvBzPR02k2-StTF4tw&s"
      />

      <ProfileCard
        name="sharan"
        age={21}
        bio="Intern Developer"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZ8vUssAqmuF6UmorGvZx8Tu6ON0gXIMTAYg&s"
      />
    </div>
  );
}

export default App;
