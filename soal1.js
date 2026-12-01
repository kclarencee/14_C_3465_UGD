class CreditCardPayment {
    constructor(amount) {
        this.method = "credit card"
        this.amount = amount
        this.fee = Math.round(amount * 0.02)

    }
}

class EwalletPayment {
    constructor(amount) {
        this.method = "E_Ewallet"
        this.amount = amount
        this.fee = 1500

    }
}

class PaymentFactory {
    static createPayment(type, amount) {
        if (typeof amount !== "number" | amount <= 0) {
            throw new Error("invalid amount")
        }

        if (amount > 5000000) {
            throw new Error("amount exceeds limit!")
        }

        type = type.toLowerCase()

        if (type === "card") {
            return new CreditCardPayment(amount)
        } else if (type === "ewallet") {
            return new EwalletPayment(amount)
        } else {
            throw new Error (" unknown payment type!")
        }
    }
}

class PaymentGateway {
    constructor() {
        if (PaymentGateway.instance) {
            return PaymentGateway.instance
        }

        this.transactions = []
        this.counter = 1
        PaymentGateway.instance = this
    }

    process(type, amount) {
        const payment = PaymentFactory.createPayment(type, amount)
        const id = "trx-" + String(this.counter).padStart(3, "0")
        const total = payment.amount + payment.fee

        this.transactions.push({
            id: id,
            method: payment.method,
            amount: payment.amount,
            fee: payment.fee,
            total: total
        })

        console.log(id + "|" + payment.method + "| RP" + payment.amount + "+ fee RP" + payment.fee + "= RP" + total)

        this.counter++
    }


        report() {
        let totalFee = 0

        for (let i = 0; i < this.transactions.length; i++) {
            totalFee += this.transactions[i].fee
        }

        console.log("Jumlah transaksi: " + this.transactions.length)
        console.log("Pendapatan fee: Rp" + totalFee)
    }
}


const g1 = new PaymentGateway()
const g2 = new PaymentGateway()

console.log("Gateway sama: " + (g1 === g2))

g1.process("card", 150000)
g2.process("ewallet", 50000)
g1.process("card", 200000)

try {
    PaymentFactory.createPayment("cash", 1000)
} catch (error) {
    console.log("Error: " + error.message)
}

try {
    PaymentFactory.createPayment("ewallet", -500)
} catch (error) {
    console.log("Error: " + error.message)
}

try {
    PaymentFactory.createPayment("card", 9000000)
} catch (error) {
    console.log("Error: " + error.message)
}

g2.report()
