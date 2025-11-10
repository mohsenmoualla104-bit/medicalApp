import React from "react";
import { View } from "react-native";

const HorizontalLine = ({
  length = "100%",
  thickness = 1,
  color = "black",
}) => {
  return (
    <View
      style={{
        height: thickness,
        width: length,
        backgroundColor: color,
        marginVertical: 10,
      }}
    />
  );
};

export default HorizontalLine;
 