export const startLogoutTimer = ({onTick, onExpire, duration = 120}) => {
    let time = duration;

    const tick = () => {
        const min = String(Math.trunc(time / 60)).padStart(2, '0');
        const sec = String(time % 60).padStart(2, '0');

        onTick(`${min}:${sec}`);

        if (time === 0) {
            clearInterval(timer);
            onExpire();
        }

        time--;
    };

    tick();
    const timer = setInterval(tick, 1000);

    return timer;
};