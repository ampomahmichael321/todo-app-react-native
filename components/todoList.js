import { View, Text, Pressable, StyleSheet } from "react-native";
import TodoItem from "./todoItem";

export default function TodoList({
  tasks,
  completedTasks,
  setTasks,
  setCompletedTasks,
}) {
  function deleteTask(index) {
    setTasks(tasks.filter((t) => t !== tasks[index]));
  }
  function deleteCompletedTask(index) {
    setCompletedTasks(
      completedTasks.filter((t) => t !== completedTasks[index]),
    );
  }
  function completeTask(index) {
    const taskToComplete = tasks[index];

    setCompletedTasks((prev) => [...prev, taskToComplete]);

    setTasks((prev) => prev.filter((_, i) => i !== index));
  }
  function moveUp(index) {
    const updatedTasks = [...tasks];
    if (index > 0) {
      [updatedTasks[index], updatedTasks[index - 1]] = [
        updatedTasks[index - 1],
        updatedTasks[index],
      ];

      setTasks(updatedTasks);
    }
  }
  function moveDown(index) {
    const updatedTasks = [...tasks];

    if (index < updatedTasks.length - 1) {
      [updatedTasks[index], updatedTasks[index + 1]] = [
        updatedTasks[index + 1],
        updatedTasks[index],
      ];

      setTasks(updatedTasks);
    }
  }
  return (
    <View>
      <View>
        <Text style={styles.sectionHeader}>Tasks</Text>
        {tasks.length > 0 ? (
          tasks.map((t, index) => {
            return (
              <TodoItem
                key={index}
                index={index}
                title={t}
                onDelete={deleteTask}
                onMoveUp={moveUp}
                onMoveDown={moveDown}
                onComplete={completeTask}
              />
            );
          })
        ) : (
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 10,
              textAlign: "center",
            }}
          >
            No task added
          </Text>
        )}
      </View>
      <View>
        <View style={{ width: "100%" }}>
          <Text style={[styles.sectionHeader, { marginTop: 30 }]}>
            Completed
          </Text>
        </View>
        {completedTasks.length > 0 ? (
          completedTasks.map((t, index) => {
            return (
              <TodoItem
                index={index}
                title={t}
                completed={true}
                key={index}
                onDelete={deleteCompletedTask}
              />
            );
          })
        ) : (
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 10,
              textAlign: "center",
            }}
          >
            No tasks completed yet
          </Text>
        )}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  sectionHeader: {
    color: "blue",
    fontSize: 15,
    borderBottomWidth: 1,
    borderBottomColor: "black",
    marginBottom: 20,
    fontFamily: "Inter_400Regular",
  },
});
