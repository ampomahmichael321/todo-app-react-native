import { StyleSheet, Text, View, Pressable, TextInput } from "react-native";
import { useState, useEffect } from "react";
import TodoList from "./components/todoList";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  useFonts,
  Inter_400Regular,
  Inter_600SemiBold,
} from "@expo-google-fonts/inter";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [addButtonClicked, setAddButtonClicked] = useState(false);

  const [newTask, setNewTask] = useState("");
  // Load the data from storage
  useEffect(() => {
    async function loadTasks() {
      try {
        const storedTasks = await AsyncStorage.getItem("tasks");

        if (storedTasks !== null) {
          setTasks(JSON.parse(storedTasks));
        }
      } catch (error) {
        console.log("Error loading tasks:", error);
      }
    }

    loadTasks();
  }, []);

  // Store data when tasks changes
  useEffect(() => {
    async function saveTasks() {
      try {
        await AsyncStorage.setItem("tasks", JSON.stringify(tasks));
      } catch (error) {
        console.log("Error saving tasks:", error);
      }
    }

    saveTasks();
  }, [tasks]);

  // function handleInputchange(event) {
  //   setNewTask(event.target.value);
  // }

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good morning ☀️";
    if (hour < 18) return "Good afternoon 🌤️";
    return "Good evening 🌙";
  };

  function addTask() {
    if (newTask !== "") {
      setTasks((t) => [...t, newTask]);
      setNewTask("");
      setAddButtonClicked(false);
    }
  }
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
  });

  if (!fontsLoaded) return null;

  return (
    <LinearGradient
      colors={["#FFFFFF", "#F6FAFF", "#EEF5FF"]}
      style={styles.container}
    >
      <Text style={styles.greeting}>{getGreeting()}</Text>
      <Text
        style={{
          fontSize: 10,
          marginBottom: 30,
          fontFamily: "Inter_400Regular",
        }}
      >
        You have {tasks.length} tasks to complete
      </Text>
      <ScrollView>
        <TodoList
          tasks={tasks}
          completedTasks={completedTasks}
          setTasks={setTasks}
          setCompletedTasks={setCompletedTasks}
        />
      </ScrollView>

      <Pressable
        style={styles.addButtonWrapper}
        onPress={() => setAddButtonClicked(!addButtonClicked)}
      >
        <Text style={styles.addButtonText}>+</Text>
      </Pressable>
      {addButtonClicked && (
        <View style={styles.blur} intensity={80} tint="#fff">
          <Pressable
            style={styles.closeButton}
            onPress={() => setAddButtonClicked(!addButtonClicked)}
          >
            <Text>X</Text>
          </Pressable>
          <View style={styles.addTaskFormWrapper}>
            <TextInput
              placeholder="Enter Task"
              style={styles.addTaskInput}
              value={newTask}
              onChangeText={setNewTask}
            />
            <Pressable style={styles.addTaskButtonWrapper} onPress={addTask}>
              <Text style={{ color: "white", fontFamily: "Inter_400Regular" }}>
                Add Task
              </Text>
            </Pressable>
          </View>
        </View>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 70,
    paddingRight: 18,
    paddingLeft: 18,
  },
  greeting: {
    fontSize: 25,
    fontFamily: "Inter_600SemiBold",
  },
  addButtonWrapper: {
    backgroundColor: "#4A90E2",
    position: "absolute",
    bottom: 40,
    right: 25,
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 60,
  },
  addButtonText: {
    color: "white",
    fontSize: 25,
    margin: 0,
    fontFamily: "Inter_400Regular",
  },
  addTaskFormWrapper: {
    backgroundColor: "white",
    padding: 10,
    height: 150,
    width: 320,
    position: "absolute",
    top: 250,
    left: 40,
    alignItems: "center",
    gap: 10,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  addTaskButtonWrapper: {
    backgroundColor: "blue",
    alignItems: "center",
    justifyContent: "center",
    maxWidth: 150,
    padding: 10,
    borderRadius: 8,
  },
  addTaskInput: {
    width: 300,
    backgroundColor: "white",
    borderStyle: "solid",
    borderColor: "#ccccccf0",
    borderWidth: 0.3,
    borderRadius: 8,
    height: 45,
    padding: 10,
    outlineColor: "#cccccc98",
    fontFamily: "Inter_400Regular",
  },
  blur: {
    backgroundColor: "rgba(174, 171, 171, 0.4)",
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
  closeButton: {
    position: "absolute",
    top: 50,
    right: 20,
    padding: 10,
    backgroundColor: "#ffffffff",
    fontFamily: "Inter_400Regular",
  },
});
