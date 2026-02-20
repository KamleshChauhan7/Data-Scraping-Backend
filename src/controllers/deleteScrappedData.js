import {
  centralDB,
  User,
  UserBranch,
  Branch,
  Business,
  Area,
  PinCode,
  SeanebIdentifier,
  BusinessGallery,
  BusinessProduct,
  UserProduct
} from "../models/index.js";

export const deleteScrapedData = async (req, res) => {
  const t = await centralDB.transaction();

  try {
    const SCRAP_ID = "scrapuser";

    // Find scrap user
    const scrapUser = await User.findOne({
      where: { seaneb_id: SCRAP_ID },
      transaction: t
    });

    if (!scrapUser) {
      await t.rollback();
      return res.status(404).json({ message: "Scrap user not found" });
    }

    //   Get all branches created by scrapuser

    const branches = await Branch.findAll({
      where: { seaneb_id: SCRAP_ID },
      attributes: ["branch_id", "business_id", "area_id", "pincode_id"],
      transaction: t
    });

    if (!branches.length) {
      await t.rollback();
      return res.json({ message: "No scraped data found" });
    }

    const branchIds = branches.map(b => b.branch_id);
    const businessIds = [...new Set(branches.map(b => b.business_id))];
    const areaIds = [...new Set(branches.map(b => b.area_id).filter(Boolean))];
    const pincodeIds = [...new Set(branches.map(b => b.pincode_id).filter(Boolean))];

    //  Delete UserBranch mappings
    await UserBranch.destroy({
      where: { user_id: scrapUser.user_id },
      transaction: t,
      force: true
    });

    //   Delete Branches
    await Branch.destroy({
      where: { branch_id: branchIds },
      transaction: t,
      force: true
    });


    // Delete UserProduct
    await UserProduct.destroy({
      where:{user_id:scrapUser.user_id},
      transaction:t,
      force:true
    })

    //  Delete Businesses
    await Business.destroy({
      where: { business_id: businessIds },
      transaction: t,
      force: true
    });


    // Delete Business Products

    await BusinessProduct.destroy({
      where:{business_id:businessIds},
      transaction:t,
      force:true
    });

    //   Delete Areas if unused
    for (const areaId of areaIds) {
      const count = await Branch.count({
        where: { area_id: areaId },
        transaction: t
      });

      if (count === 0) {
        await Area.destroy({
          where: { area_id: areaId },
          transaction: t,
          force: true
        });
      }
    }

    //   Delete Pincode if unused
    for (const pincodeId of pincodeIds) {
      const count = await PinCode.count({
        where: { pincode_id: pincodeId },
        transaction: t
      });

      if (count === 0) {
        await PinCode.destroy({
          where: { pincode_id: pincodeId },
          transaction: t,
          force: true
        });
      }
    }

    // Delete Business Gallery
    for (const branchId of branchIds) {
      const count = await BusinessGallery.count({
        where: { branch_id: branchId },
        transaction: t
      });

      if (count === 0) {
        await BusinessGallery.destroy({
          where: { branch_id:  branchId},
          transaction: t,
          force: true
        });
      }
    }


    //   Delete scrap user
    await User.destroy({
      where: { user_id: scrapUser.user_id },
      transaction: t,
      force: true
    });

    // Delete Seaneb Identifier

    await SeanebIdentifier.destroy({
      where: { seaneb_id: SCRAP_ID },
      transaction: t,
      force: true
    });

    await t.commit();

    return res.json({
      message: "All scraped data cleaned safely"
    });

  } catch (error) {
    await t.rollback();
    console.error(error);

    return res.status(500).json({
      message: "Failed to delete scraped data",
      error: error.message
    });
  }
};
