import * as shape from "d3-shape";
import { useEffect, useState } from "react";
import { Dimensions, ScrollView, StyleSheet, View } from "react-native";
import { Query } from "react-native-appwrite";
import { Card, Divider, List, Text, useTheme } from "react-native-paper";
import { Circle, Path } from "react-native-svg";
import { AreaChart, Grid, XAxis, YAxis } from "react-native-svg-charts";
import {
  DATABASE_ID,
  databases,
  PROFILE_TABLE,
  WEIGHTS_TABLE,
} from "../../lib/appwrite";
import { useAuth } from "../../lib/auth-context";

export default function ProgressScreen() {
  const theme = useTheme();
  const { user } = useAuth();
  const [weightHistory, setWeightHistory] = useState([]);
  const [notify, setNotify] = useState("");
  const [startWeight, setStartWeight] = useState(0);
  const [targetWeight, setTargetWeight] = useState(0);

  const fetchAllUserWeights = async () => {
    if (!user) return;
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        WEIGHTS_TABLE,
        [Query.equal("user_id", user.$id), Query.orderAsc("recorded_at")]
      );
      if (response.documents.length === 0) {
        setNotify("Track your Weights to start your journy");
        setWeightHistory([]);
      } else {
        setNotify("");
        setWeightHistory(response.documents);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchUserTargets = async () => {
    if (!user) return;
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        PROFILE_TABLE,
        [Query.equal("user_id", user.$id)]
      );
      if (response.documents.length > 0) {
        setStartWeight(response.documents[0].initial_weight);
        setTargetWeight(response.documents[0].target_weight);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchAllUserWeights();
    fetchUserTargets();
  }, [user]);

  const [toolTipPos, setToolTipPos] = useState({
    x: 0,
    y: 0,
    visible: false,
    value: 0,
  });
  const [showPoint, setShowPoint] = useState(false);

  const handlePointPress = (data) => {
    setToolTipPos({
      x: data.x,
      y: data.y,
      visible: !showPoint,
      value: data.value,
    });
    setShowPoint(!showPoint);
  };

  const formatDate = (isoString) => {
    if (!isoString) return "N/A";
    const [year, month, day] = isoString.split("T")[0].split("-");
    return `${day}/${month}/${year.slice(-2)}`;
  };

  const data = weightHistory.map((item) => item.new_weight);
  const chartLabels = weightHistory.map((item) => {
    const d = new Date(item.recorded_at);
    return `${d.getDate()}/${d.getMonth() + 1}`;
  });

  const initWeight = parseFloat(startWeight);
  const tWeight = parseFloat(targetWeight);

  // Custom Decorator to draw dots on the line
  const Decorator = ({ x, y, data }) => {
    return data.map((value, index) => (
      <Circle
        key={index}
        cx={x(index)}
        cy={y(value)}
        r={6}
        stroke={"#03a9f4"}
        strokeWidth={2}
        fill={"white"}
        onPress={() => handlePointPress({ x: x(index), y: y(value), value })}
      />
    ));
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        Weight Progress
      </Text>

      <Card style={styles.chartCard}>
        <View style={{ height: 250, flexDirection: "row", padding: 16 }}>
          {/* Y-Axis: Explicitly set the min/max to your targets */}
          <YAxis
            data={[initWeight, tWeight]}
            contentInset={{ top: 20, bottom: 20 }}
            svg={{ fill: "grey", fontSize: 10 }}
            numberOfTicks={10}
            formatLabel={(value) => `${value}kg`}
            min={tWeight}
            max={initWeight}
          />

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View
              style={{
                width: Math.max(
                  Dimensions.get("window").width - 100,
                  data.length * 60
                ),
              }}
            >
              <AreaChart
                style={{ flex: 1 }}
                data={data}
                contentInset={{ top: 20, bottom: 20, left: 10, right: 10 }}
                curve={shape.curveNatural} // This is the "bezier" look
                svg={{ fill: "rgba(3, 169, 244, 0.1)" }} // The shadow
                min={tWeight}
                max={initWeight}
              >
                <Grid svg={{ strokeDasharray: [5, 5] }} />

                {/* The Progress Line */}
                <Path
                  key={"line"}
                  d={undefined} // svg-charts handles this
                  stroke={"#03a9f4"}
                  strokeWidth={3}
                  fill={"none"}
                />

                <Decorator />
              </AreaChart>

              <XAxis
                style={{ marginHorizontal: 10, height: 20 }}
                data={data}
                formatLabel={(value, index) => chartLabels[index]}
                contentInset={{ left: 10, right: 10 }}
                svg={{ fontSize: 10, fill: "black" }}
              />
            </View>
          </ScrollView>
        </View>
      </Card>
      {/*Track History Section  */}
      <Text variant="titleMedium" style={styles.listTitle}>
        Track History
      </Text>
      <ScrollView style={{ flex: 1 }}>
        {weightHistory.map((item, index) => {
          const prevItem = weightHistory[index - 1];
          let icon = "";
          let iconColor = "";

          if (prevItem) {
            if (item.new_weight < prevItem.new_weight) {
              icon = "trending-down";
              iconColor = "green";
            } else if (item.new_weight > prevItem.new_weight) {
              icon = "trending-up";
              iconColor = "red";
            }
          }

          if (!prevItem) {
            if (item.new_weight < initWeight) {
              icon = "trending-down";
              iconColor = "green";
            } else if (item.new_weight > initWeight) {
              icon = "trending-up";
              iconColor = "red";
            }
          }

          return (
            <View key={index}>
              <List.Item
                title={`${item.new_weight} Kg`}
                description={formatDate(item.recorded_at)}
                left={(props) => <List.Icon {...props} icon="calendar" />}
                right={(props) => (
                  <List.Icon {...props} icon={icon} color={iconColor} />
                )}
              />
              <Divider />
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f5f5f5",
  },
  title: {
    marginBottom: 16,
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 1.5,
  },
  chartCard: {
    padding: 4,
    borderRadius: 16,
    elevation: 4,
    backgroundColor: "white",
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
    paddingRight: 64,
    paddingTop: 30,
  },
  listTitle: {
    textAlign: "center",
    marginTop: 20,
    fontWeight: "bold",
    fontSize: 20,
  },
});
