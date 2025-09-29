import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

export default function Index() {
  return (
    <>
      <Text className="text-3xl font-bold text-blue-500">Test123</Text>
      <Button variant="default" size="md" action="primary">
        <ButtonText>Click me</ButtonText>
      </Button>
    </>
  );
}
