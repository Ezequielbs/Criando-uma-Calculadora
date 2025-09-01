import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

function Calculadora() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState(null);

  const somar = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (!isNaN(n1) && !isNaN(n2)) {
      setResultado(n1 + n2);
    } else {
      setResultado("Digite valores válidos!");
    }
  };

  const limpar = () => {
    setNum1("");
    setNum2("");
    setResultado(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Calculadora de Soma</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o primeiro número"
        value={num1}
        onChangeText={setNum1}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Digite o segundo número"
        value={num2}
        onChangeText={setNum2}
        keyboardType="numeric"
      />

      <View style={styles.botoes}>
        <Button title="Somar" onPress={somar} />
      </View>

      <View style={styles.botoes}>
        <Button title="Limpar" color="red" onPress={limpar} />
      </View>

      {resultado !== null && <Text style={styles.resultado}>Resultado: {resultado}</Text>}
    </View>
  );
}

export default Calculadora;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    width: "80%",
    height: 45,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },
  botoes: {
    marginTop: 10,
    width: "80%",
  },
  resultado: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
});
