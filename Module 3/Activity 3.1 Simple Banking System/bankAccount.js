// ===============================
// BankAccount Class Definition
// ===============================
class BankAccount {
    constructor(accountNumber, accountHolder, balance = 0) {
        this.accountNumber = accountNumber;
        this.accountHolder = accountHolder;
        this.balance = balance;
    }

    // Deposit money into the account
    deposit(amount) {
        if (amount > 0) {
            this.balance += amount;
            console.log(`Deposited £${amount}. New balance: £${this.balance}`);
        } else {
            console.log("Deposit amount must be positive.");
        }
    }

    // Withdraw money from the account
    withdraw(amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            console.log(`Withdrew £${amount}. New balance: £${this.balance}`);
        } else {
            console.log("Invalid withdrawal amount or insufficient funds.");
        }
    }

    // Check the current balance
    checkBalance() {
        console.log(`Account Balance for ${this.accountHolder}: £${this.balance}`);
        return this.balance;
    }
}

// Export for use in index.js
export { BankAccount };
