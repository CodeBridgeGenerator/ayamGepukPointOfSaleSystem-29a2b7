
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
stockNo: faker.lorem.sentence(""),
itemName: faker.lorem.sentence(""),
currentStock: faker.lorem.sentence(""),
unit: faker.lorem.sentence(""),
reorderLevel: faker.lorem.sentence(""),
supplier: faker.lorem.sentence(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
