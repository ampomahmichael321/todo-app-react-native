import Checkbox from "expo-checkbox";
import { View, Pressable, Text, StyleSheet } from "react-native";
import Svg, { Path } from "react-native-svg";
export default function TodoItem({
  title,
  completed,
  onDelete,
  onMoveDown,
  onMoveUp,
  index,
  onComplete,
}) {
  return (
    <View style={styles.todoContainer}>
      <View style={styles.todoLeft}>
        <Checkbox
          value={completed ? true : false}
          onValueChange={() => {
            onComplete(index);
          }}
        />
        <Text
          style={[
            completed && { textDecorationLine: "line-through" },
            { fontFamily: "Inter_400Regular" },
          ]}
        >
          {title}
        </Text>
      </View>
      <View style={styles.todoRight}>
        {!completed && (
          <>
            <Pressable onPress={() => onMoveUp(index)}>
              <Svg
                xmlns="http://www.w3.org/2000/svg"
                height="24px"
                viewBox="0 -960 960 960"
                width="24px"
                fill="#87aee8ff"
              >
                <Path d="M440-160v-487L216-423l-56-57 320-320 320 320-56 57-224-224v487h-80Z" />
              </Svg>
            </Pressable>
            <Pressable onPress={() => onMoveDown(index)}>
              <Svg
                xmlns="http://www.w3.org/2000/svg"
                height="24px"
                viewBox="0 -960 960 960"
                width="24px"
                fill="#87aee8ff"
              >
                <Path d="M440-800v487L216-537l-56 57 320 320 320-320-56-57-224 224v-487h-80Z" />
              </Svg>
            </Pressable>
          </>
        )}
        <Pressable onPress={() => onDelete(index)}>
          <Svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
            fill="#BB271A"
          >
            <Path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" />
          </Svg>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  todoContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderStyle: "solid",
    borderColor: "#ccccccf0",
    borderWidth: 0.3,
    borderRadius: 8,
    padding: 5,
    height: 60,
    marginBottom: 15,
    shadowColor: "#00000030",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  todoLeft: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  todoRight: {
    flexDirection: "row",
    alignContent: "center",
    gap: 7,
  },
});
