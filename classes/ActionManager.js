export default class ActionManager {
    constructor(){
        this.actions = JSON.parse(localStorage.getItem("actions")) || [];
        this.balance = 0;
    }

    addAction(action) {
        this.actions.push(action);
        this.calcBalance();
        localStorage.removeItem("actions");
        localStorage.setItem("actions", JSON.stringify(this.actions));
    }

    deleteAction(id) {
        let indexToDelete = this.actions.findIndex((action) => action.id == id);
        this.actions.splice(indexToDelete, 1);
        this.calcBalance();
        localStorage.removeItem("actions");
        localStorage.setItem("actions", JSON.stringify(this.actions));
    }

    updateAction(id, newAmount) {
        let indexToUpdate = this.actions.findIndex((action) => action.id == id);
        this.actions[indexToUpdate].amount = newAmount;
        if (newAmount < 0) this.actions[indexToUpdate].type = "expense";
        else this.actions[indexToUpdate].type = "income";
        this.calcBalance();
        localStorage.removeItem("actions");
        localStorage.setItem("actions", JSON.stringify(this.actions));
    }

    calcBalance() {
        this.balance = this.actions.reduce((total, action) => total + action.amount, 0);
    }
}

