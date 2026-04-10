import {accounts} from './data/accounts.js';
import {elements} from './ui/elements.js';
import {updateUI, showApp, hideApp} from './ui/render.js';
import {formatNow} from './utils/format.js';
import {
    createUsernames,
    transferMoney,
    requestLoan,
    closeAccount,
} from './services/accountService.js';
import {startLogoutTimer} from './services/timerService.js';

let currentAccount;
let timer;
let sorted = false;

createUsernames(accounts);

const resetTimer = () => {
    if (timer) clearInterval(timer);

    timer = startLogoutTimer({
        onTick: value => {
            elements.labelTimer.textContent = value;
        },
        onExpire: () => {
            elements.labelWelcome.textContent = 'Log in to get started';
            hideApp();
        },
    });
};

elements.btnLogin.addEventListener('click', e => {
    e.preventDefault();

    currentAccount = accounts.find(
        acc => acc.username === elements.inputLoginUsername.value
    );

    if (currentAccount?.pin === +elements.inputLoginPin.value) {
        elements.labelWelcome.textContent = `Welcome back, ${
            currentAccount.owner.split(' ')[0]
        }`;
        elements.labelDate.textContent = formatNow(currentAccount.locale);

        showApp();
        updateUI(currentAccount, sorted);

        elements.inputLoginUsername.value = '';
        elements.inputLoginPin.value = '';
        elements.inputLoginPin.blur();

        resetTimer();
    }
});

elements.btnTransfer.addEventListener('click', e => {
    e.preventDefault();

    const amount = +elements.inputTransferAmount.value;
    const receiverAcc = accounts.find(
        acc => acc.username === elements.inputTransferTo.value
    );

    elements.inputTransferAmount.value = '';
    elements.inputTransferTo.value = '';

    if (transferMoney(currentAccount, receiverAcc, amount)) {
        updateUI(currentAccount, sorted);
        resetTimer();
    }
});

elements.btnLoan.addEventListener('click', e => {
    e.preventDefault();

    const amount = Math.floor(elements.inputLoanAmount.value);
    elements.inputLoanAmount.value = '';

    setTimeout(() => {
        if (requestLoan(currentAccount, amount)) {
            updateUI(currentAccount, sorted);
            resetTimer();
        }
    }, 2500);
});

elements.btnClose.addEventListener('click', e => {
    e.preventDefault();

    if (
        elements.inputCloseUsername.value === currentAccount.username &&
        +elements.inputClosePin.value === currentAccount.pin
    ) {
        closeAccount(accounts, currentAccount);
        hideApp();
    }

    elements.inputCloseUsername.value = '';
    elements.inputClosePin.value = '';
});

elements.btnSort.addEventListener('click', e => {
    e.preventDefault();
    sorted = !sorted;
    updateUI(currentAccount, sorted);
});