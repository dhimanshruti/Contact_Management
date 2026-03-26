const { Contact, validateContact } = require("../models/Contact");
const auth = require("../middlewares/auth");
const mongoose = require("mongoose");

const router = require("express").Router();

router.post("/create", auth, async (req, res) => {
  const { error } = validateContact(req.body);

  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  const { name, email, phone } = req.body;

  try {
    const newContact = new Contact({
      name,
      email,
      phone,
      postedBy: req.user._id,
    });

    const result = await newContact.save();

    return res.status(201).json({ ...result._doc });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: "Server error" });
  }
});

router.get("/mycontacts", auth, async (req, res) => {
  try {
    const myContacts = await Contact.find({
      postedBy: req.user._id,
    }).populate("postedBy", "-password");

    return res.status(200).json({ contacts: myContacts.reverse() });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: "Server error" });
  }
});


router.put("/update", auth, async (req, res) => {
  const { id } = req.body;

  if (!id) return res.status(400).json({ error: "no id specified." });

  if (!mongoose.isValidObjectId(id))
    return res.status(400).json({ error: "invalid id" });

  try {
    const contact = await Contact.findById(id);

    if (!contact)
      return res.status(404).json({ error: "contact not found" });

    if (req.user._id.toString() !== contact.postedBy.toString())
      return res.status(401).json({ error: "Unauthorized" });

    const updatedData = { ...req.body, id: undefined };

    const result = await Contact.findByIdAndUpdate(id, updatedData, {
      new: true,
    });

    return res.status(200).json({ ...result._doc });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: "Server error" });
  }
});


router.delete("/delete/:id", auth, async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id))
    return res.status(400).json({ error: "invalid id" });

  try {
    const contact = await Contact.findById(id);

    if (!contact)
      return res.status(404).json({ error: "contact not found" });

    if (req.user._id.toString() !== contact.postedBy.toString())
      return res.status(401).json({ error: "Unauthorized" });

    await Contact.deleteOne({ _id: id });

    const myContacts = await Contact.find({
      postedBy: req.user._id,
    });

    return res.status(200).json({ myContacts: myContacts.reverse() });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: "Server error" });
  }
});


router.get("/:id", auth, async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id))
    return res.status(400).json({ error: "invalid id" });

  try {
    const contact = await Contact.findById(id);

    if (!contact)
      return res.status(404).json({ error: "contact not found" });

    return res.status(200).json({ ...contact._doc });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;