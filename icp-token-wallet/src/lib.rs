use ic_cdk::{query, update};
use candid::{CandidType, Deserialize};
use std::collections::HashMap;

#[derive(CandidType, Deserialize, Clone)]
struct Token {
    owner: String,
    balance: u64,
}

#[derive(CandidType, Deserialize)]
struct TransferArgs {
    from: String,  // Added from field for sender
    to: String,
    amount: u64,
}

thread_local! {
    static TOKENS: std::cell::RefCell<HashMap<String, Token>> = 
        std::cell::RefCell::new(HashMap::new());
}

// Query current balance
#[query]
fn get_balance(owner: String) -> u64 {
    TOKENS.with(|tokens| {
        tokens.borrow().get(&owner)
            .map(|token| token.balance)
            .unwrap_or(0)
    })
}

// Transfer tokens
#[update]
fn transfer(args: TransferArgs) -> Result<(), String> {
    TOKENS.with(|tokens| {
        let mut tokens_mut = tokens.borrow_mut();
        
        // Check sender's balance (using args.from for the sender)
        let sender_token = tokens_mut.get_mut(&args.from)
            .ok_or("Sender not found")?;
        
        if sender_token.balance < args.amount {
            return Err("Insufficient balance".to_string());
        }
        
        // Deduct from sender
        sender_token.balance -= args.amount;
        
        // Add to receiver (clone `args.to` to avoid move error)
        let receiver_token = tokens_mut.entry(args.to.clone())  // Clone `args.to` here
            .or_insert(Token {
                owner: args.to.clone(),  // Clone `args.to` here
                balance: 0,
            });
        receiver_token.balance += args.amount;
        
        Ok(())
    })
}

// Initialize wallet
#[update]
fn create_wallet(owner: String, initial_balance: u64) -> Result<(), String> {
    TOKENS.with(|tokens| {
        let mut tokens_mut = tokens.borrow_mut();
        
        if tokens_mut.contains_key(&owner) {
            return Err("Wallet already exists".to_string());
        }
        
        tokens_mut.insert(owner.clone(), Token {
            owner,
            balance: initial_balance,
        });
        
        Ok(())
    })
}
