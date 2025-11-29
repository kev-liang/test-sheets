import { Button, Card, Text } from "react-native-paper";

// TODO change project type
const ProjectItem = ({ project }: { project: any }) => (
  <Card mode="elevated">
    <Card.Content>
      <Text variant="titleMedium">{project.title}</Text>
      <Text variant="bodyMedium">{project.description}</Text>
      <Text variant="bodySmall">Created {project.createdAt}</Text>
    </Card.Content>
    <Card.Actions>
      <Button onPress={() => console.log("Edit", project.id)}>Edit</Button>
      <Button onPress={() => console.log("Delete", project.id)}>Delete</Button>
    </Card.Actions>
  </Card>
);

export default ProjectItem;
