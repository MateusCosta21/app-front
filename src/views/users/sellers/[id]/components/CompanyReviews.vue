<template>
    <b-col lg="3">
        <b-card no-body class="text-center">
            <b-card-body>
                <h4 class="mb-0 text-dark fw-medium">Company Reviews</h4>
                <div class="p-2 d-flex gap-3 bg-light align-items-center justify-content-center mt-3 rounded">
                    <ul class="d-flex text-warning m-0 fs-24  list-unstyled">
                        <li>
                            <i class="bx bxs-star"></i>
                        </li>
                        <li>
                            <i class="bx bxs-star"></i>
                        </li>
                        <li>
                            <i class="bx bxs-star"></i>
                        </li>
                        <li>
                            <i class="bx bxs-star"></i>
                        </li>
                        <li>
                            <i class="bx bxs-star-half"></i>
                        </li>
                    </ul>
                    <p class="mb-0 text-dark fw-medium fs-16">4.5 Out of 5</p>
                </div>
                <p class="text-primary mt-2 fw-medium">Based on +23.5k Review</p>

                <div class="my-4">
                    <div class="d-flex align-items-center gap-3">
                        <h5 class="mb-0 flex-shrink-0">5 star :</h5>
                        <b-progress class="flex-grow-1" style="height: 10px;">
                            <b-progress-bar variant="warning" :value="80" />
                        </b-progress>
                    </div>
                    <div class="d-flex align-items-center gap-3 my-3">
                        <h5 class="mb-0 flex-shrink-0">4 star :</h5>
                        <b-progress class="flex-grow-1" style="height: 10px;">
                            <b-progress-bar variant="warning" :value="50" />
                        </b-progress>
                    </div>
                    <div class="d-flex align-items-center gap-3 my-3">
                        <h5 class="mb-0 flex-shrink-0">3 star :</h5>
                        <b-progress class="flex-grow-1" style="height: 10px;">
                            <b-progress-bar variant="warning" :value="30" />
                        </b-progress>
                    </div>
                    <div class="d-flex align-items-center gap-3 my-3">
                        <h5 class="mb-0 flex-shrink-0">2 star :</h5>
                        <b-progress class="flex-grow-1" style="height: 10px;">
                            <b-progress-bar variant="warning" :value="20" />
                        </b-progress>
                    </div>
                    <div class="d-flex align-items-center gap-3 mt-3">
                        <h5 class="mb-0 flex-shrink-0">1 star :</h5>
                        <b-progress class="flex-grow-1" style="height: 10px;">
                            <b-progress-bar variant="warning" :value="10" />
                        </b-progress>
                    </div>
                </div>
                <a href="#!" class="text-primary mt-2 fw-medium">How do we calculate ratings ?</a>
            </b-card-body>
        </b-card>
    </b-col>
</template>