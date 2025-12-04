📊 Personal Expense Tracker – React App

A clean and modern personal expense tracking dashboard built using React, featuring:

Add income and expenses
Category selection
Real-time summary
Search and month filtering
LocalStorage persistence
Responsive modern UI

This app allows users to track their monthly financial activity in a visually clean and user-friendly dashboard.

🚀 Features
✅ Add Transactions

Add description, category, amount, type (income/expense), and date
Beautiful UI with clean form layout

✅ Monthly Summary

Displays total income, total expenses, and net balance
Auto-calculated every time a transaction is added or removed

✅ Transaction Table

Clean and modern UI
Includes Search bar and Month filter
Fully responsive
Edit/Delete buttons (if you add later)

✅ LocalStorage Support

Your data will not disappear after refreshing or closing the browser.
All transactions are saved using:
localStorage.setItem("transactions", JSON.stringify(transactions));
and loaded using:
JSON.parse(localStorage.getItem("transactions"))

✅ Fully Responsive

The layout adapts beautifully to desktops, tablets, and mobile screens.

🛠️ Tech Stack
Technology	Purpose
React (Vite or CRA)	Frontend UI
CSS / Flexbox / Grid	Styling
LocalStorage	Data persistence
Hooks (useState, useEffect)	State management
📂 Project Structure
src/
│
├── App.js
├── index.js

⚙️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

2️⃣ Navigate to the project folder
cd YOUR_REPO_NAME

3️⃣ Install dependencies
npm install

4️⃣ Start the development server
npm start        # for create-react-app
# or
npm run dev      # for Vite

🧠 How Data is Stored

All transactions are stored in localStorage so the data stays even after:

✓ Refresh
✓ Browser close
✓ System restart

The saving logic:

useEffect(() => {
  if (transactions.length > 0) {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }
}, [transactions]);


The loading logic:

useEffect(() => {
  const saved = localStorage.getItem("transactions");
  if (saved) {
    setTransactions(JSON.parse(saved));
  }
}, []);

📸 Screenshots

![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)

![Dashboard](./screenshots/dashboard.png)
![Add Transaction](./screenshots/form.png)

🌟 Future Enhancements (Optional)

Dark mode
Category-wise charts
Export to CSV
User authentication
Cloud database (Firebase / MongoDB)

 Author
Mrunali Mahamunkar

Feel free to connect or contribute!

⭐ Support the Project

If you like this project, don’t forget to add a star ⭐ on GitHub!