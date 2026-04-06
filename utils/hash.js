import * as Crypto from "expo-crypto";

export async function gerarHash(texto) {
  return await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    texto
  );
}
