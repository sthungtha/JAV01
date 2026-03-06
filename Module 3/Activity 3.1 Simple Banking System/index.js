// ===============================
// Main Program
// ===============================
import { BankAccount } from './bankAccount.js';

// Create accounts
const account1 = new BankAccount(1001, "Alice", 500);
const account2 = new BankAccount(1002, "Bob", 1000);

// Demonstrate usage
account1.deposit(200);
account1.withdraw(100);
account1.checkBalance();

account2.deposit(500);
account2.withdraw(2000); // should fail
account2.checkBalance();

// Accessible in browser console
window.account1 = account1;
window.account2 = account2;
