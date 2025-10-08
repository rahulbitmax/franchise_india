class FranchisorController {
    constructor(FranchisorModel, cloudinary) {
        this.FranchisorModel = FranchisorModel;
        this.cloudinary = cloudinary;
    }

    async createFranchisor(req, res) {
        try {
            const {
                categories,
                sector,
                serviceProduct,
                state,
                city,
                minInvestment,
                maxInvestment,
                areaRequired,
                franchiseOutlets,
                franchisorName,
                aboutSection
            } = req.body;

            const result = await this.cloudinary.uploader.upload(req.file.path);
            const logoUrl = result.secure_url;

            const franchisor = new this.FranchisorModel({
                categories,
                sector,
                serviceProduct,
                state,
                city,
                minInvestment,
                maxInvestment,
                areaRequired,
                franchiseOutlets,
                franchisorName,
                aboutSection,
                logoUrl
            });

            await franchisor.save();
            res.status(201).json({ message: 'Franchisor created successfully', franchisor });
        } catch (error) {
            res.status(500).json({ message: 'Error creating franchisor', error });
        }
    }

    async getFranchisors(req, res) {
        try {
            const franchisors = await this.FranchisorModel.find();
            res.status(200).json(franchisors);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching franchisors', error });
        }
    }

    async updateFranchisor(req, res) {
        try {
            const { id } = req.params;
            const updateData = req.body;

            if (req.file) {
                const result = await this.cloudinary.uploader.upload(req.file.path);
                updateData.logoUrl = result.secure_url;
            }

            const franchisor = await this.FranchisorModel.findByIdAndUpdate(id, updateData, { new: true });
            if (!franchisor) {
                return res.status(404).json({ message: 'Franchisor not found' });
            }

            res.status(200).json({ message: 'Franchisor updated successfully', franchisor });
        } catch (error) {
            res.status(500).json({ message: 'Error updating franchisor', error });
        }
    }

    async deleteFranchisor(req, res) {
        try {
            const { id } = req.params;
            const franchisor = await this.FranchisorModel.findByIdAndDelete(id);
            if (!franchisor) {
                return res.status(404).json({ message: 'Franchisor not found' });
            }

            res.status(200).json({ message: 'Franchisor deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting franchisor', error });
        }
    }
}

export default FranchisorController;