import UrlModel from "../../models/Url.model..js";
export const trackCounter = async (req, res) => {
  try {
    const { u } = req.query;
    const url = new URL(u);
    const path = url.pathname;
    const id = path.split("/").pop();
    const isMatch = await UrlModel.findOne({
      shortUrl: id,
    });
    if (!isMatch) {
      res.status(404).json({ message: "URL not found!" });
      return;
    }
    res.status(201).json({
      count: isMatch.totalClicks,
      shortUrl: id,
    });
  } catch (error) {
    console.log(error);
  }
};
