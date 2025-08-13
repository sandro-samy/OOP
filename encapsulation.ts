interface Account {
  deposit(amount: number): void;
  withdraw(amount: number): void;
  balance: number
}

class BankAccount implements Account {
  
  constructor(private _balance: number) {}

  deposit(amount: number) {
    this._balance += amount;
  }

  withdraw(amount: number) {
    this._balance -= amount;
  }

  get balance() {
    return this._balance
  }
}

const qnbAccount = new BankAccount(10_000)

console.log(qnbAccount.balance)

qnbAccount.deposit(20_000)
qnbAccount.withdraw(2_500)


console.log(qnbAccount.balance)