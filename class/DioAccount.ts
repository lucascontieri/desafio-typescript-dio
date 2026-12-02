export abstract class DioAccount {
  private name: string;
  private readonly accountNumber: number;
  balance: number = 0;
  status: boolean = true

  constructor(name: string, accountNumber: number) {
    this.name = name;
    this.accountNumber = accountNumber;
  }

  setName = (name: string): void => {
    this.name = name;
    console.log("\nNome alterado com sucesso!\n");
  };

  getName = (): string => {
    return this.name;
  };

  deposit = (): void => {
    if(this.validateStatus()){
        console.log('Você depositou com êxito!');
        
    }
  };

  withDraw = (): void => {
    console.log("Saque efetuado com sucesso!");
  };

  getBalance = (): void => {
    console.log(this.balance);
  };

  private validateStatus = (): boolean => {
    if(this.status) {
        return this.status
    }
    throw new Error('Conta inativa!') 
  }
}
