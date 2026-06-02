import WorkItem from "@/models/DigitalItems";

export async function createDigitalItem(
  title: string,
  description: string
) {
  return WorkItem.create({
    title,
    description,
  });
}

export async function getDigitalItems() {
  return WorkItem.find().sort({
    createdAt: -1,
  });
}