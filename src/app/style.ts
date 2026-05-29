import { StyleSheet } from "react-native";
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#323233",
        padding: 25
    },

    header: {
        paddingHorizontal: 20,
        paddingTop: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',

    },

    logo: {
        fontSize: 24,
        color: "#fff",
        fontWeight: 'bold'

    },

      inputContainer: {
    backgroundColor: "#000",
    margin: 20,
    borderRadius: 10,
    flexDirection: "row",
    paddingHorizontal: 15,
    paddingVertical: 10,
    gap: 15,
    alignItems: "center",
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: "#fff",
  },

  buttonSearch: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});



