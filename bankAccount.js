const makeAccount = function () {
  let balance = 0;
  return {
    deposit: function (amount) {
      balance = balance + amount;
      console.log(`deposited ${amount} rupees`);
    },

    withDrawl: function (amount) {
      balance = balance - amount;
      if (balance < 0) console.log("insufficient balance");
      console.log(`withdrawl ${amount} rupees`);
    },

    getBalance: function () {
      return balance;
    },
  };
};
const account = makeAccount();
console.log(account.deposit(1000));
console.log(account.withDrawl(500));
console.log(account.getBalance());
