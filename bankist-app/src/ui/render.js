import { elements } from './elements.js';
import { formatCur, formatMovementDate } from '../utils/format.js';
import { calcBalance, calcSummary } from '../services/accountService.js';

export const renderMovements = (acc, sort = false) => {
    elements.containerMovements.innerHTML = '';

    const combined = acc.movements.map((mov, i) => ({
        movement: mov,
        movementDate: acc.movementsDates.at(i),
    }));

    if (sort) combined.sort((a, b) => a.movement - b.movement);

    combined.forEach((item, i) => {
        const type = item.movement > 0 ? 'deposit' : 'withdrawal';
        const displayDate = formatMovementDate(new Date(item.movementDate), acc.locale);
        const formattedMov = formatCur(item.movement, acc.locale, acc.currency);

        const html = `
      <div class="movements__row">
        <div class="movements__type movements__type--${type}">
          ${i + 1} ${type}
        </div>
        <div class="movements__date">${displayDate}</div>
        <div class="movements__value">${formattedMov}</div>
      </div>
    `;

        elements.containerMovements.insertAdjacentHTML('afterbegin', html);
    });
};

export const renderBalance = acc => {
    acc.balance = calcBalance(acc);
    elements.labelBalance.textContent = formatCur(acc.balance, acc.locale, acc.currency);
};

export const renderSummary = acc => {
    const summary = calcSummary(acc);

    elements.labelSumIn.textContent = formatCur(summary.incomes, acc.locale, acc.currency);
    elements.labelSumOut.textContent = formatCur(summary.out, acc.locale, acc.currency);
    elements.labelSumInterest.textContent = formatCur(summary.interest, acc.locale, acc.currency);
};

export const updateUI = (acc, sort = false) => {
    renderMovements(acc, sort);
    renderBalance(acc);
    renderSummary(acc);
};

export const showApp = () => {
    elements.containerApp.style.opacity = 100;
};

export const hideApp = () => {
    elements.containerApp.style.opacity = 0;
};