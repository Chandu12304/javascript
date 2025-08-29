function api1() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Hello from api1");
        }, 2000);
    });
}
module.exports = api1;