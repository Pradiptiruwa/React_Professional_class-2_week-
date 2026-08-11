function OnChange() {

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    console.log(event.target.value);
  }

  return (
    <input
      type="text"
      placeholder="Type something"
      onChange={handleChange}
    />
  );
}

export default OnChange;