import {
  Table
} from "@chakra-ui/react";
import { NavLink } from "react-router";
import Questions from "../data/Questions";

const QuestionCard = () => {
  return (
    <Table.Body>
      {Questions.map((item,index) => (
        <NavLink to={`/problem/${index}`} key={index} >
          <Table.Row cursor={"pointer"} p={10} key={index}>
            <Table.Cell w={"3%"}>{index+1}.</Table.Cell>
            <Table.Cell w={"60%"}>{item.title}</Table.Cell>
            <Table.Cell fontWeight={"400"} color={"#ff9500"}>
              {"Medium"}
            </Table.Cell>
          </Table.Row>
        </NavLink>
      ))}
    </Table.Body>
  );
};

export default QuestionCard;
