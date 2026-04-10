export const createUsernames = accounts => {
    accounts.forEach(acc => {
        acc.username = acc.owner
            .toLowerCase()
            .split(' ')
            .map(name => name[0])
            .join('');
    });
};

export const calcBalance = acc =>
    acc.movements.reduce((sum, mov) => sum + mov, 0);

export const calcSummary = acc => {
    const incomes = acc.movements
        .filter(mov => mov > 0)
        .reduce((sum, mov) => sum + mov, 0);

    const out = acc.movements
        .filter(mov => mov < 0)
        .reduce((sum, mov) => sum + mov, 0);

    const interest = acc.movements
        .filter(mov => mov > 0)
        .map(deposit => (deposit * acc.interestRate) / 100)
        .filter(int => int >= 1)
        .reduce((sum, int) => sum + int, 0);

    return {
        incomes,
        out: Math.abs(out),
        interest,
    };
};

export const transferMoney = (fromAcc, toAcc, amount) => {
    if (
        amount <= 0 ||
        !toAcc ||
        fromAcc.balance < amount ||
        toAcc.username === fromAcc.username
    ) {
        return false;
    }

    fromAcc.movements.push(-amount);
    toAcc.movements.push(amount);

    const now = new Date().toISOString();
    fromAcc.movementsDates.push(now);
    toAcc.movementsDates.push(now);

    return true;
};

export const requestLoan = (acc, amount) => {
    if (amount > 0 && acc.movements.some(mov => mov >= amount * 0.1)) {
        acc.movements.push(amount);
        acc.movementsDates.push(new Date().toISOString());
        return true;
    }
    return false;
};

export const closeAccount = (accounts, currentAccount) => {
    const index = accounts.findIndex(acc => acc.username === currentAccount.username);
    if (index >= 0) accounts.splice(index, 1);
};