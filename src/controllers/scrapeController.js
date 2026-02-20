import {
    centralDB,
    User,
    Business,
    Branch,
    Area,
    City,
    State,
    Country,
    MainCategory,
    ProductMaster,
    UserBranch,
    Role,
    PinCode,
    SeanebIdentifier,
    BusinessGallery,
    BusinessProduct,
    UserProduct
} from "../models/index.js";

import { resolveCity } from "../services/location/resolveCity.service.js";
import { resolveTimeZone } from "../services/location/resolveTimeZone.service.js";
import { cleanBusinessName } from "../services/ai/cleanBusinessName.service.js";

export const scrapeData = async (req, res) => {
    const t = await centralDB.transaction();

    try {
        const { category, place } = req.body;

        if (!place?.placeId || !place?.name) {
            return res.status(400).json({ message: "Invalid place data" });
        }

        const {
            name,
            address,
            phone,
            website,
            latitude,
            longitude,
            placeId,
        } = place;


        // If duplicate branch then prevent it
        const existingBranch = await Branch.findOne({
            where: { gmaps_id: placeId },
            transaction: t,
        });

        if (existingBranch) {
            await t.rollback();
            return res.json({ message: "Business already exists", count: 0 });
        }

        // resolve city
        const location = await resolveCity(placeId);

        if (!location?.city) {
            throw new Error("City could not be resolved from Google");
        }


        //  country find or create
        const [country] = await Country.findOrCreate({
            where: { country_name: location.country },
            defaults: {
                country_name: location.country,
                country_short_name: location.country?.substring(0, 3) || "IND",
                language_code: "en",
            },
            transaction: t,
        });

        //  State find or create
        const [state] = await State.findOrCreate({
            where: {
                country_id: country.country_id,
                state_slug: location.state_slug
            },
            defaults: {
                state_name: location.state,
                state_short: location.state_short,
                country_id: country.country_id,
                state_slug: location.state_slug

            },
            transaction: t,
        });


        // resolve timezone 
        const timezoneId = await resolveTimeZone(
            location.latitude,
            location.longitude,
            t
        );

        // Create or find City

        const [city] = await City.findOrCreate({
            where: {
                city_name: location.city
                // state_id: state.state_id,
            },
            defaults: {
                city_name: location.city,
                state_id: state.state_id,
                latitude: location.latitude,
                longitude: location.longitude,
                timezone_id: timezoneId,
            },
            transaction: t,
        });

        // Pincode
        let pincode = null;

        if (location.pincode) {
            [pincode] = await PinCode.findOrCreate({
                where: { pincode: location.pincode },
                defaults: { pincode: location.pincode },
                transaction: t,
            });
        }

        // Area
        const [area] = await Area.findOrCreate({
            where: {
                area_name: city.city_name,
                area_slug: city.city_slug,
                city_id: city.city_id,

            },
            defaults: {
                area_name: city.city_name,
                area_slug: city.city_slug,
                city_id: city.city_id,
                timezone_id: timezoneId,
            },
            transaction: t,
        });


        // seaneb identifier exist first 
        const [identifier] = await SeanebIdentifier.findOrCreate({
            where: { seaneb_id: "scrapuser" },
            defaults: { seaneb_id: "scrapuser" },
            transaction: t,
        });

        // ensure scrapuser exist
        let scrapUser = await User.findOne({
            where: { seaneb_id: identifier.seaneb_id },
            transaction: t,
        });

        if (!scrapUser) {
            scrapUser = await User.create(
                {
                    first_name: "Scrap",
                    last_name: "User",
                    seaneb_id: identifier.seaneb_id,
                    dob: "2000-01-01",
                    gender: 0,
                    country_code: "91",
                    mobile_number: "9999999999",
                    is_mobile_verified: true,
                    timezone_id: timezoneId,
                    home_town: city.city_id,
                    account_status: 1,
                },
                { transaction: t }
            );
        }


        // PRODUCT & CATEGORY

        const product = await ProductMaster.findOne({
            where: { product_key: category },
            transaction: t
        });

        const [mainCategory] = await MainCategory.findOrCreate({
            where: { product_id: product.product_id },
            defaults: {
                main_category_name: `${category}-scrapp`,
                product_id: product.product_id
            },
            transaction: t
        });

        if (!mainCategory) throw new Error("Main category not found");


        // Create Business


        let cleanedName;

        // Clean name BY Open AI
        try {
            cleanedName = await cleanBusinessName(name);
        } catch (err) {
            console.log("AI failed, using manual clean");
        }

        const business = await Business.create(
            {
                business_name: cleanedName,
                display_name: cleanedName,
                main_category_id: mainCategory.main_category_id,
                business_status: 1,
            },
            { transaction: t }
        );

        //
        await BusinessProduct.create(
            {
                business_id: business.business_id,
                product_id: product.product_id,
                is_registered: true,
                registered_at: new Date(),
            },
            { transaction: t }
        );


        // Create a default branch

        // clean phone
        const cleanPhone = phone
            ? phone.replace(/\D/g, "").slice(0, 15)
            : "0000000000";

        // branch creation
        const branch = await Branch.create(
            {
                business_id: business.business_id,
                seaneb_id: scrapUser.seaneb_id,
                primary_number: cleanPhone,
                business_email: null,
                about_branch: "Imported via Google Scraper",
                address,
                gmaps_id: placeId,
                timezone_id: timezoneId,
                latitude: location.latitude,
                longitude: location.longitude,
                area_id: area.area_id,
                pincode_id: pincode?.pincode_id || null,
                branch_status: 0,
            },
            { transaction: t }
        );



        // Store featured image first
        if (place.featuredImage) {
            await BusinessGallery.create(
                {
                    branch_id: branch.branch_id,
                    media_url: place.featuredImage,
                    media_type: 0, // image
                },
                { transaction: t }
            );
        }

        // Store additional photos
        if (place.photos) {
            const photoArray = place.photos.split(",").map(p => p.trim());

            for (const photo of photoArray) {
                await BusinessGallery.create(
                    {
                        branch_id: branch.branch_id,
                        media_url: photo,
                        media_type: 0,
                    },
                    { transaction: t }
                );
            }
        }

        // find or create user role
        const [userRole] = await Role.findOrCreate({
            where: { role_name: "user" },
            defaults: {
                role_name: "user",
                is_default: true
            },
            transaction: t
        });

        // Create user product

        await UserProduct.findOrCreate({
            where: {
                user_id: scrapUser.user_id,
                product_id: product.product_id,
            },
            defaults: {
                registered_at: new Date(),
                login_count: 1,
                last_login_at: new Date(),
                is_active: true,
            },
            transaction: t
        });

        await UserBranch.create(
            {
                user_id: scrapUser.user_id,
                branch_id: branch.branch_id,
                role_id: userRole.role_id,
            },
            { transaction: t }
        );

        //   transiction
        await t.commit();

        return res.json({
            message: "Business imported successfully",
            business_id: business.business_id,
            branch_id: branch.branch_id,
        });
    } catch (error) {
        await t.rollback();
        console.error(error);

        return res.status(500).json({
            message: "Failed to import business",
            error: error.message,
        });
    }
};
