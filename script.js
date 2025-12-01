function calculateAge() {
  const day = parseInt(document.getElementById("day").value);
  const month = parseInt(document.getElementById("month").value) - 1; // JS months start from 0
  const year = parseInt(document.getElementById("year").value);

  // Basic validation
  if (!day || (!month && month !== 0) || !year) {
    document.getElementById("result").innerHTML =
      "⚠ Please enter valid day, month, and year.";
    return;
  }

  // Check for invalid dates like 31 Feb, 30 Feb, 32 Jan etc.
  const dob = new Date(year, month, day);
  if (
    dob.getFullYear() !== year ||
    dob.getMonth() !== month ||
    dob.getDate() !== day
  ) {
    document.getElementById("result").innerHTML = "⚠ Invalid date entered.";
    return;
  }

  const today = new Date();

  if (dob > today) {
    document.getElementById("result").innerHTML =
      "⚠ Date of birth cannot be in the future.";
    return;
  }

  // Age Calculation
  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  // Borrow days if needed
  if (days < 0) {
    months--;
    const prevMonthDays = new Date(
      today.getFullYear(),
      today.getMonth(),
      0
    ).getDate();
    days += prevMonthDays;
  }

  // Borrow months if needed
  if (months < 0) {
    years--;
    months += 12;
  }

  document.getElementById("result").innerHTML = `🎉 You are <br><br> 
        <b>${years}</b> years, 
        <b>${months}</b> months, and 
        <b>${days}</b> days old.`;
}
