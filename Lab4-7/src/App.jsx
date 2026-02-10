function ProfileIcon({name}) {
  return <div>{name}</div>;
}

function Header({name}) {
  return (
    <header>
      <ProfileIcon name={name}/>
    </header>
  );
}

function App() {
  const user = "John Doe";

  return (
    <div>
      <Header name={user}/>
    </div>
  );
}

export default App;
