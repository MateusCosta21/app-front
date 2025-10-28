<template>
  <b-card no-body>
    <b-card-header>
      <b-card-title>Meta Options</b-card-title>
    </b-card-header>
    <b-card-body>
      <b-row>
        <b-col lg="6">
          <b-form>
            <b-form-group label="Meta Title" label-for="meta-title" class="mb-3">
              <b-form-input type="text" id="meta-title" placeholder="Enter Title" model-value="Fashion Brand" />
            </b-form-group>
          </b-form>
        </b-col>
        <b-col lg="6">
          <b-form>
            <b-form-group label="Meta Tag Keyword" label-for="meta-tag" class="mb-3">
              <b-form-input type="text" id="meta-tag" placeholder="Enter word" model-value="fashion" />
            </b-form-group>
          </b-form>
        </b-col>
        <b-col lg="12">
          <div class="mb-0">
            <b-form-group label="Description" label-for="description">
              <b-form-textarea id="description" class="bg-light-subtle" placeholder="Type description" rows="4" />
            </b-form-group>
          </div>
        </b-col>
      </b-row>
    </b-card-body>
  </b-card>
</template>