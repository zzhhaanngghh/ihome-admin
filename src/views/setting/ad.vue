<template>
  <div class="list-container">
    <el-card>
      <el-divider content-position="left">首页广告位配置</el-divider>
      <!-- <div class="ad-banner"> -->
      <el-row :gutter="0">
        <el-form
          ref="pixForm"
          :model="pixFormData"
          :rules="pixFormRules"
          size="mini"
          label-width="100px"
          label-position="top"
        >
          <el-col :span="12">
            <el-form-item label="第一个广告位" prop="ad1" required>
              <el-upload
                ref="ad1"
                :file-list="ad1fileList"
                :action="ad1Action"
                :auto-upload="false"
                :before-upload="ad1BeforeUpload"
                list-type="picture-card"
                accept="image/*"
                limit="1"
              >
                <i class="el-icon-plus"></i>
                <div slot="tip" class="el-upload__tip">
                  只能上传不超过 2MB 的image/*文件
                </div>
              </el-upload>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="第二个广告位" prop="ad2" required>
              <el-upload
                ref="ad2"
                :file-list="ad2fileList"
                :action="ad2Action"
                :auto-upload="false"
                :before-upload="ad2BeforeUpload"
                list-type="picture-card"
                accept="image/*"
              >
                <i class="el-icon-plus"></i>
                <div slot="tip" class="el-upload__tip">
                  只能上传不超过 2MB 的image/*文件
                </div>
              </el-upload>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="第三个广告位" prop="ad3" required>
              <el-upload
                ref="ad3"
                :file-list="ad3fileList"
                :action="ad3Action"
                :auto-upload="false"
                :before-upload="ad3BeforeUpload"
                list-type="picture-card"
                accept="image/*"
              >
                <i class="el-icon-plus"></i>
                <div slot="tip" class="el-upload__tip">
                  只能上传不超过 2MB 的image/*文件
                </div>
              </el-upload>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="第四个广告位" prop="ad4" required>
              <el-upload
                ref="ad4"
                :file-list="ad4fileList"
                :action="ad4Action"
                :auto-upload="false"
                :before-upload="ad4BeforeUpload"
                list-type="picture-card"
                accept="image/*"
              >
                <i class="el-icon-plus"></i>
                <div slot="tip" class="el-upload__tip">
                  只能上传不超过 2MB 的image/*文件
                </div>
              </el-upload>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="第五个广告位" prop="ad5" required>
              <el-upload
                ref="ad5"
                :file-list="ad5fileList"
                :action="ad5Action"
                :auto-upload="false"
                :before-upload="ad5BeforeUpload"
                list-type="picture-card"
                accept="image/*"
              >
                <i class="el-icon-plus"></i>
                <div slot="tip" class="el-upload__tip">
                  只能上传不超过 2MB 的image/*文件
                </div>
              </el-upload>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="第六个广告位" prop="ad6" required>
              <el-upload
                ref="ad6"
                :file-list="ad6fileList"
                :action="ad6Action"
                :auto-upload="false"
                :before-upload="ad6BeforeUpload"
                list-type="picture-card"
                accept="image/*"
              >
                <i class="el-icon-plus"></i>
                <div slot="tip" class="el-upload__tip">
                  只能上传不超过 2MB 的image/*文件
                </div>
              </el-upload>
            </el-form-item>
          </el-col>
        </el-form>
      </el-row>

      <!-- </div> -->
    </el-card>
  </div>
</template>
<script>
  export default {
    name: 'Ad',
    data() {
      return { show: true }
    },
    created() {},
    mounted() {},
    methods: {},
  }
</script>
<style lang="scss" scoped>
  .ad-banner {
    display: block;
    overflow: auto;
  }
  .title {
  }
</style>
