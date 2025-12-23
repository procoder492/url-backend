import UrlModel from "../../models/Url.model..js";
export const urlRedirect = async (req, res) => {
  try {
    const { id } = req.params;
    const url = await UrlModel.findOneAndUpdate(
      {
        shortUrl: id,
      },
      {
        $inc: { totalClicks: 1 },
        $currentDate: { lastClickedAt: true },
      }
    );

    if (!url) {
      return res.status(404).json({ message: "URL NOT FOUND" });
    }

    res.redirect(url.orginalUrl);
  } catch (error) {
    console.log(error);
  }
};
