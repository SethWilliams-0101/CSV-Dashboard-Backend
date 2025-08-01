const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    Name: String,
    LastName: String,
    Email: { type: String, unique: true },
    Company: String,
    Title: String,
    Phone: String,
    Address: String,
    City: String,
    State: String,
    PostalCode: String,
    Country: String,
    Industry: String,
    Employee_Range__c: String,
    MktoPersonNotes: String,
    UTM_Source__c: String,
    UTM_Content__c: String,
    UTM_Detail__c: String,
    UTM_Medium__c: String,
    UTM_Campaign__c: String,
    Whitepaper_Title__c: String
}, { timestamps: true });

userSchema.index({ Email: 1 });

module.exports = mongoose.model("User", userSchema);
