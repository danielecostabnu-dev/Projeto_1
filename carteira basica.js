/**
 * Sistema de carteira em BTC usando Satoshis (inteiros)
 */

// Memória do Servidor
const CONVERSION_FACTOR = 100000000; // 1 BTC = 100 milhões de Satoshis

const wallet = {
  satoshiCredits: 0,
  locked: false,
};

const wallet2 = {
  satoshiCredits: 0,
  locked: false,
};

const wallet3 = {
  satoshiCredits: 0,
  locked: true,
};

// ==========================================
// 1. Função de Depósito
// ==========================================
function depositBTC(btcValue, wallet) {
  if (wallet.locked) return;

  const satoshis = Math.round(btcValue * CONVERSION_FACTOR);
  wallet.satoshiCredits += satoshis;
}

// ==========================================
// 2. Função de Saque
// ==========================================
function withdrawBTC(btcValue, wallet) {
  if (wallet.locked) return;

  const satoshis = Math.round(btcValue * CONVERSION_FACTOR);

  if (wallet.satoshiCredits >= satoshis) {
    wallet.satoshiCredits -= satoshis;
  } else {
    console.error("Saldo insuficiente");
  }
}

// ==========================================
// Testes
// ==========================================
function unitTests() {
  console.log("Iniciando depósitos fracionados...");

  // Carteira 1
  depositBTC(0.1, wallet);
  depositBTC(0.2, wallet);

  // Carteira 2 (valores com mais de 8 casas)
  depositBTC(0.100000009, wallet2);
  depositBTC(0.200000009, wallet2);

  [wallet, wallet2, wallet3].forEach((w, index) => {
    const credits = w.satoshiCredits / CONVERSION_FACTOR;

    if (credits === 0.3) {
      console.log(
        `Carteira ${index + 1}: ✅ SUCESSO! Saldo exato: ${credits} BTC`,
      );
    } else {
      console.error(
        `Carteira ${index + 1}: ❌ ERRO! Saldo: ${credits} BTC`,
      );
    }
  });
}

unitTests();
